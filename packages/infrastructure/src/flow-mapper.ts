import type { FlowNames, NewFlow } from "@hushpot/application";
import { DAY_IN_MS, STEP_TRAITS, type Address, type AmountRule, type Flow, type SealedStep } from "@hushpot/domain";
import type { Hex } from "viem";
import type { Deployment } from "./deployments";
import { saltFrom, type Strategy } from "./strategy";

const SECOND = 1_000;
const DAY_IN_SECONDS = DAY_IN_MS / SECOND;
const NO_ADDRESS: Address = "0x0000000000000000000000000000000000000000";

const PAY_ACTION = 0;
const ROUTE_ACTION = 1;
const RULES: readonly AmountRule[] = ["fixed", "capped"];

export type StoredFlow = {
  owner: Address;
  createdAt: number;
  lastRunAt: number;
  runCount: number;
  approved: boolean;
  revoked: boolean;
  strategyHash: Hex;
  strategyKey: Hex;
  pot: Hex;
  limits: readonly Hex[];
  sealedStrategy: Hex;
};

type StoredStep = Strategy["steps"][number];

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
  strategy: Strategy,
  strategyKey: string,
  names: FlowNames | null,
  deployment: Deployment,
): Flow {
  return {
    id,
    name: names?.name ?? `Flow ${id}`,
    owner: stored.owner,
    agent: strategy.agent,
    accountant: strategy.accountant === NO_ADDRESS ? null : strategy.accountant,
    steps: strategy.steps.map((step, index) => readStep(step, index, names?.labels[index], deployment)),
    pot: null,
    revoked: stored.revoked,
    createdAt: stored.createdAt * SECOND,
    expiresAt: strategy.expiresAt * SECOND,
    intervalDays: strategy.interval / DAY_IN_SECONDS,
    approved: stored.approved,
    lastRunAt: stored.runCount === 0 ? null : stored.lastRunAt * SECOND,
    strategyKey,
  };
}

function toSeconds(milliseconds: number): number {
  return Math.floor(milliseconds / SECOND);
}

function daysToSeconds(days: number): number {
  return Math.round(days * DAY_IN_SECONDS);
}

export function stepTarget(step: SealedStep, deployment: Deployment): Address {
  if (step.kind === "swap") return deployment.swap;
  if (step.kind === "yield") return deployment.earn;
  return step.recipient;
}

export function describeStrategy(flow: NewFlow | Flow, strategyKey: string, deployment: Deployment): Strategy {
  return {
    agent: flow.agent,
    accountant: flow.accountant ?? NO_ADDRESS,
    expiresAt: toSeconds(flow.expiresAt),
    interval: daysToSeconds(flow.intervalDays),
    steps: flow.steps.map((step) => ({
      action: step.kind === "pay" ? PAY_ACTION : ROUTE_ACTION,
      rule: RULES.indexOf(step.rule),
      target: stepTarget(step, deployment),
    })),
    salt: saltFrom(strategyKey),
  };
}
