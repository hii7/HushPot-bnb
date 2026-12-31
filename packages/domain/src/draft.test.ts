import { describe, expect, it } from "vitest";
import type { Address } from "./address";
import { isPublishable, reviewDraft, type FlowDraft } from "./draft";

const recipient: Address = "0x1111111111111111111111111111111111111111";

const draft: FlowDraft = {
  name: "Monthly team pay",
  agent: "0x4444444444444444444444444444444444444444",
  accountant: null,
  steps: [{ id: "salary", kind: "pay", label: "Salary", rule: "fixed", limit: 100n, recipient }],
  pot: 100n,
  expiresInDays: 90,
  intervalDays: 30,
};

describe("reviewDraft", () => {
  it("accepts a complete draft", () => {
    expect(reviewDraft(draft)).toEqual([]);
  });

  it("blocks a payment without a valid recipient", () => {
    const step = { id: "broken", kind: "pay", label: "Broken", rule: "fixed", limit: 1n, recipient: "0x" } as const;
    const issues = reviewDraft({ ...draft, steps: [step] });
    expect(issues).toEqual([{ code: "missing-recipient", severity: "error", stepId: "broken" }]);
    expect(isPublishable(issues)).toBe(false);
  });

  it("blocks a bridge, which has no testnet", () => {
    const step = { id: "out", kind: "bridge", label: "Out", rule: "fixed", limit: 1n, recipient, chain: "Base" } as const;
    expect(reviewDraft({ ...draft, steps: [step] }).map((entry) => entry.code)).toEqual(["unavailable-step"]);
  });

  it.each([
    [2, 2, []],
    [1, 4, []],
    [2, 3, ["too-heavy"]],
    [3, 0, ["too-heavy"]],
  ] as const)("weighs %i swaps with %i payments", (swaps, payments, expected) => {
    const pay = draft.steps[0]!;
    const swap = { id: "swap", kind: "swap", label: "Swap", rule: "fixed", limit: 1n, receive: "cBNB" } as const;
    const steps = [...Array(swaps).fill(swap), ...Array(payments).fill(pay)];
    expect(reviewDraft({ ...draft, steps, pot: 1_000n }).map((entry) => entry.code)).toEqual(expected);
  });

  it("only warns when the pot is below the maximum spend", () => {
    const issues = reviewDraft({ ...draft, pot: 99n });
    expect(issues.map((entry) => entry.code)).toEqual(["pot-below-maximum"]);
    expect(isPublishable(issues)).toBe(true);
  });
});
