import type { Address } from "./address";
import type { TokenSymbol } from "./token";

export type StepKind = "pay" | "swap" | "yield";

export type AmountRule = "fixed" | "capped";

type StepBase<Limit> = {
  id: string;
  label: string;
  rule: AmountRule;
  limit: Limit;
};

export type PayStep<Limit = bigint> = StepBase<Limit> & { kind: "pay"; recipient: Address };

export type SwapStep<Limit = bigint> = StepBase<Limit> & {
  kind: "swap";
  receive: Exclude<TokenSymbol, "USDC" | "cUSDC">;
};

export type YieldStep<Limit = bigint> = StepBase<Limit> & { kind: "yield"; vault: string };

export type Step<Limit = bigint> = PayStep<Limit> | SwapStep<Limit> | YieldStep<Limit>;

export type SealedAmount = bigint | null;

export type SealedStep = Step<SealedAmount>;

export type StepTraits = {
  title: string;
  settlement: "instant" | "batched";
};

export const STEP_TRAITS: Record<StepKind, StepTraits> = {
  pay: { title: "Pay", settlement: "instant" },
  swap: { title: "Swap", settlement: "batched" },
  yield: { title: "Earn", settlement: "batched" },
};

export const MAX_ROUTES = 2;

export const MAX_FLOW_WEIGHT = 6;

export function isRoute({ kind }: Pick<Step, "kind">): boolean {
  return STEP_TRAITS[kind].settlement === "batched";
}

export function isTooHeavy(steps: readonly Pick<Step, "kind">[]): boolean {
  const routes = steps.filter(isRoute).length;
  return routes > MAX_ROUTES || steps.length + routes > MAX_FLOW_WEIGHT;
}

export function stepRecipient(step: SealedStep): Address | null {
  return step.kind === "pay" ? step.recipient : null;
}
