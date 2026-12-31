import { describe, expect, it } from "vitest";
import type { Address } from "./address";
import { potShortfall, type OpenFlow } from "./flow";
import { formatAmount, parseAmount } from "./money";
import { settleRun } from "./run";

const supplier: Address = "0x1111111111111111111111111111111111111111";
const stranger: Address = "0x2222222222222222222222222222222222222222";
const now = 1_000_000;

const flow: OpenFlow = {
  id: 1,
  name: "Monthly team pay",
  owner: "0x3333333333333333333333333333333333333333",
  agent: "0x4444444444444444444444444444444444444444",
  accountant: null,
  steps: [
    { id: "salary", kind: "pay", label: "Salary", rule: "fixed", limit: 1_200n, recipient: stranger },
    { id: "bill", kind: "pay", label: "Bill", rule: "capped", limit: 500n, recipient: supplier },
  ],
  pot: 5_000n,
  revoked: false,
  createdAt: 0,
  expiresAt: now * 2,
  intervalDays: 30,
  approved: true,
  lastRunAt: null,
  strategyKey: "0x",
};

const bill = (amount: bigint, recipient: Address = supplier) => [{ stepId: "bill", amount, recipient }];

describe("settleRun", () => {
  it("pays an amount exactly at the cap", () => {
    expect(settleRun(flow, bill(500n), now)).toMatchObject({ accepted: true, pot: 3_300n });
  });

  it("sends zero above the cap and still pays the other steps", () => {
    const outcome = settleRun(flow, bill(501n), now);
    expect(outcome.accepted && outcome.results.map((result) => result.paid)).toEqual([1_200n, 0n]);
  });

  it("sends zero when the pot runs out", () => {
    const outcome = settleRun({ ...flow, pot: 1_300n }, bill(400n), now);
    expect(outcome.accepted && outcome.results.map((result) => result.paid)).toEqual([1_200n, 0n]);
  });

  it("never pays a negative amount into the pot", () => {
    const outcome = settleRun(flow, bill(-200n), now);
    expect(outcome).toMatchObject({ accepted: true, pot: 3_800n });
  });

  it("rejects the whole run for a different recipient", () => {
    expect(settleRun(flow, bill(10n, stranger), now)).toEqual({ accepted: false, reason: "wrong-recipient" });
  });

  it("allows a first run even when the chain clock is ahead", () => {
    expect(settleRun({ ...flow, createdAt: now + 60_000 }, bill(10n), now).accepted).toBe(true);
  });

  it.each([
    [{ revoked: true }, "revoked"],
    [{ expiresAt: now }, "expired"],
    [{ lastRunAt: now - 1 }, "too-early"],
    [{ approved: false }, "needs-approval"],
  ] as const)("rejects %o", (change, reason) => {
    expect(settleRun({ ...flow, ...change }, bill(10n), now)).toEqual({ accepted: false, reason });
  });
});

describe("potShortfall", () => {
  it("stays unknown while any amount is sealed", () => {
    expect(potShortfall({ ...flow, pot: null })).toBeNull();
    expect(potShortfall({ ...flow, steps: flow.steps.map((step) => ({ ...step, limit: null })) })).toBeNull();
  });

  it("is what the pot lacks to cover every limit", () => {
    expect(potShortfall({ ...flow, pot: 1_000n })).toBe(700n);
    expect(potShortfall(flow)).toBe(0n);
  });
});

describe("money", () => {
  it("round-trips formatted amounts", () => {
    expect(parseAmount("1,234.5", "cUSDC")).toBe(1_234_500_000n);
    expect(formatAmount(1_234_500_000n, "cUSDC")).toBe("1,234.50");
  });

  it.each(["", "-1", "1.2345678", "abc", "12,50", "4,50", "1.250,50", "1,2345", ",500"])("rejects %s", (value) => {
    expect(parseAmount(value, "cUSDC")).toBeNull();
  });
});
