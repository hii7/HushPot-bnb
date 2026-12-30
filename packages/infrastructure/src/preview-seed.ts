import { DAY_IN_MS, type Address, type Flow, type Run, type Step } from "@hushpot/domain";
import type { Snapshot } from "./memory-database";

const USDC = 1_000_000n;

export const PREVIEW_ACCOUNTS = {
  owner: "0x8f3a5c1e7b2d4960a1c3e5f7092b4d6e8f0a21bc",
  agent: "0x41d7e9b3c5a70f2e8d6b4c1a3957e0f2d4b68ac1",
  accountant: "0xc02e4a6f8b1d3957e0a2c4d6f8193b5d7e9f0a34",
  budi: "0x2b9d4f6183a5c7e90f1b3d5a7c9e1f3b5d7a8e60",
  sari: "0x7e1c3a5d9f0b2468ace13579bdf02468ace1357f",
  joko: "0x95f0d2b4a6c8e1375913bd57f9e1c3a5b7d90e2c",
  supplier: "0xd46a8c0e2f4b6d8193a5c7e9f1b3d5f7a9c0b1e8",
} as const satisfies Record<string, Address>;

const payroll: Step[] = [
  { id: "budi", kind: "pay", label: "Budi", rule: "fixed", limit: 1_200n * USDC, recipient: PREVIEW_ACCOUNTS.budi },
  { id: "sari", kind: "pay", label: "Sari", rule: "fixed", limit: 1_450n * USDC, recipient: PREVIEW_ACCOUNTS.sari },
  { id: "joko", kind: "pay", label: "Joko", rule: "fixed", limit: 980n * USDC, recipient: PREVIEW_ACCOUNTS.joko },
  {
    id: "supplier",
    kind: "pay",
    label: "Cable Store",
    rule: "capped",
    limit: 500n * USDC,
    recipient: PREVIEW_ACCOUNTS.supplier,
  },
];

const treasury: Step[] = [
  { id: "to-bnb", kind: "swap", label: "Gas reserve", rule: "capped", limit: 300n * USDC, receive: "cBNB" },
  { id: "idle", kind: "yield", label: "Idle cash", rule: "fixed", limit: 2_000n * USDC, vault: "Preview USDC vault" },
];

function flow(change: Pick<Flow, "id" | "name" | "steps" | "pot"> & Partial<Flow>, now: number): Flow {
  return {
    owner: PREVIEW_ACCOUNTS.owner,
    agent: PREVIEW_ACCOUNTS.agent,
    accountant: PREVIEW_ACCOUNTS.accountant,
    revoked: false,
    createdAt: now - 62 * DAY_IN_MS,
    expiresAt: now + 180 * DAY_IN_MS,
    intervalDays: 30,
    approved: false,
    lastRunAt: null,
    ...change,
  };
}

function payrollRun(id: number, startedAt: number, bill: bigint): Run {
  return {
    id,
    flowId: 1,
    startedAt,
    startedBy: "agent",
    txHash: `0x${`5e${id}c91ab`.repeat(8)}`,
    results: payroll.map((step) => {
      const requested = step.rule === "fixed" ? step.limit : bill;
      return { stepId: step.id, requested, paid: requested <= step.limit ? requested : 0n, progress: "settled" };
    }),
  };
}

export function createPreviewSeed(now: number): Snapshot {
  const lastPayroll = now - 31 * DAY_IN_MS;
  return {
    flows: [
      flow({ id: 1, name: "Monthly team pay", steps: payroll, pot: 5_000n * USDC, lastRunAt: lastPayroll }, now),
      flow({ id: 2, name: "Treasury top-up", steps: treasury, pot: 2_600n * USDC, intervalDays: 7, approved: true }, now),
      flow(
        {
          id: 3,
          name: "Design retainer",
          steps: payroll.slice(1, 2),
          pot: 0n,
          revoked: true,
          lastRunAt: now - 48 * DAY_IN_MS,
        },
        now,
      ),
    ],
    runs: [payrollRun(2, lastPayroll, 740n * USDC), payrollRun(1, lastPayroll - 30 * DAY_IN_MS, 420n * USDC)],
    balances: { [PREVIEW_ACCOUNTS.owner]: { publicUsdc: 2_500n * USDC, privateUsdc: 8_400n * USDC } },
  };
}
