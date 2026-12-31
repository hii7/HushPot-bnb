import type { FlowNames } from "@hushpot/application";
import { DAY_IN_MS, STEP_TRAITS, type Address, type AmountRule, type Flow, type SealedStep } from "@hushpot/domain";
import type { Hex } from "viem";
import type { Deployment } from "./deployments";

const SECOND = 1_000;
const DAY_IN_SECONDS = DAY_IN_MS / SECOND;
const NO_ADDRESS: Address = "0x0000000000000000000000000000000000000000";

export const PAY_ACTION = 0;
export const ROUTE_ACTION = 1;
export const RULES: readonly AmountRule[] = ["fixed", "capped"];

export type StoredFlow = {
  owner: Address;
  agent: Address;
  accountant: Address;
  createdAt: number;
  expiresAt: number;
  lastRunAt: number;
  interval: number;
  runCount: number;
  approved: boolean;
  revoked: boolean;
  pot: Hex;
};

export type StoredStep = { action: number; rule: number; target: Address; limit: Hex };

function readStep(stored: StoredStep, index: number, label: string | undefined, { swap }: Deployment): SealedStep {
  const base = { id: String(index), rule: RULES[stored.rule] ?? "fixed", limit: null };
  if (stored.action === PAY_ACTION) {
    return { ...base, kind: "pay", label: label ?? `Payment ${index + 1}`, recipient: stored.target };
  }
  if (stored.target.toLowerCase() === swap.toLowerCase()) {
    return { ...base, kind: "swap", label: label ?? STEP_TRAITS.swap.title, receive: "cBNB" };
  }
  return { ...base, kind: "yield", label: label ?? STEP_TRAITS.yield.title, vault: "HushPot test vault" };
}

export function readFlow(
  id: number,
  stored: StoredFlow,
  steps: readonly StoredStep[],
  names: FlowNames | null,
  deployment: Deployment,
): Flow {
  return {
    id,
    name: names?.name ?? `Flow ${id}`,
    owner: stored.owner,
    agent: stored.agent,
    accountant: stored.accountant === NO_ADDRESS ? null : stored.accountant,
    steps: steps.map((step, index) => readStep(step, index, names?.labels[index], deployment)),
    pot: null,
    revoked: stored.revoked,
    createdAt: stored.createdAt * SECOND,
    expiresAt: stored.expiresAt * SECOND,
    intervalDays: stored.interval / DAY_IN_SECONDS,
    approved: stored.approved,
    lastRunAt: stored.runCount === 0 ? null : stored.lastRunAt * SECOND,
  };
}

export function toSeconds(milliseconds: number): number {
  return Math.floor(milliseconds / SECOND);
}

export function daysToSeconds(days: number): number {
  return Math.round(days * DAY_IN_SECONDS);
}

export function stepTarget(step: SealedStep, deployment: Deployment): Address {
  if (step.kind === "swap") return deployment.swap;
  if (step.kind === "yield") return deployment.earn;
  return step.recipient;
}
