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

  it.each(["pay", "bridge"] as const)("blocks a %s step without a valid recipient", (kind) => {
    const base = { id: "broken", label: "Broken", rule: "fixed", limit: 1n, recipient: "0x" } as const;
    const step = kind === "pay" ? { ...base, kind } : { ...base, kind, chain: "Base" as const };
    const issues = reviewDraft({ ...draft, steps: [step] });
    expect(issues).toEqual([{ code: "missing-recipient", severity: "error", stepId: "broken" }]);
    expect(isPublishable(issues)).toBe(false);
  });

  it("only warns when the pot is below the maximum spend", () => {
    const issues = reviewDraft({ ...draft, pot: 99n });
    expect(issues.map((entry) => entry.code)).toEqual(["pot-below-maximum"]);
    expect(isPublishable(issues)).toBe(true);
  });
});
