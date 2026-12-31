import type { Address } from "./address";
import { sumAmounts } from "./money";
import type { SealedAmount, SealedStep, Step } from "./step";

export const MAX_STEPS = 5;

export const DAY_IN_MS = 86_400_000;

export type Flow = {
  id: number;
  name: string;
  owner: Address;
  agent: Address;
  accountant: Address | null;
  steps: SealedStep[];
  pot: SealedAmount;
  revoked: boolean;
  createdAt: number;
  expiresAt: number;
  intervalDays: number;
  approved: boolean;
  lastRunAt: number | null;
  strategyKey: string;
};

export type SealedFlow = { id: number; owner: Address; canOpen: boolean };

export function isSealedFlow(flow: Flow | SealedFlow): flow is SealedFlow {
  return "canOpen" in flow;
}

export type OpenFlow = Omit<Flow, "steps" | "pot"> & { steps: Step[]; pot: bigint };

export type RunBlock = "revoked" | "expired" | "too-early" | "needs-approval";

export type FlowStatus = "ready" | "waiting" | "needs-approval" | "expired" | "revoked";

export function nextRunAt(flow: Flow): number {
  return flow.lastRunAt === null ? flow.createdAt : flow.lastRunAt + flow.intervalDays * DAY_IN_MS;
}

export function findRunBlock(flow: Flow, now: number): RunBlock | null {
  if (flow.revoked) return "revoked";
  if (now >= flow.expiresAt) return "expired";
  if (flow.lastRunAt !== null && now < nextRunAt(flow)) return "too-early";
  if (!flow.approved) return "needs-approval";
  return null;
}

export function flowStatus(flow: Flow, now: number): FlowStatus {
  const block = findRunBlock(flow, now);
  if (block === null) return "ready";
  return block === "too-early" ? "waiting" : block;
}

export function hasEnded(status: FlowStatus): boolean {
  return status === "revoked" || status === "expired";
}

export function maximumSpend(flow: { steps: readonly Step[] }): bigint {
  return sumAmounts(flow.steps.map((step) => step.limit));
}

export function isOpen(flow: Flow): flow is OpenFlow {
  return flow.pot !== null && flow.steps.every((step) => step.limit !== null);
}

export function potShortfall(flow: Flow): SealedAmount {
  if (!isOpen(flow)) return null;
  const missing = maximumSpend(flow) - flow.pot;
  return missing > 0n ? missing : 0n;
}
