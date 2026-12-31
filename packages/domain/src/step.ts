import type { Address } from "./address";
import type { TokenSymbol } from "./token";

export type StepKind = "pay" | "swap" | "yield" | "bridge";

export type AmountRule = "fixed" | "capped";

export type BridgeChain = "Base" | "Arbitrum" | "Ethereum";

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

export type BridgeStep<Limit = bigint> = StepBase<Limit> & {
  kind: "bridge";
  chain: BridgeChain;
  recipient: Address;
};

export type Step<Limit = bigint> = PayStep<Limit> | SwapStep<Limit> | YieldStep<Limit> | BridgeStep<Limit>;

export type SealedAmount = bigint | null;

export type SealedStep = Step<SealedAmount>;

export type StepTraits = {
  title: string;
  settlement: "instant" | "batched" | "external";
  signer: "agent" | "owner";
  network: "BSC testnet" | "BNB Chain mainnet";
};

export const STEP_TRAITS: Record<StepKind, StepTraits> = {
  pay: { title: "Pay", settlement: "instant", signer: "agent", network: "BSC testnet" },
  swap: { title: "Swap", settlement: "batched", signer: "agent", network: "BSC testnet" },
  yield: { title: "Earn", settlement: "batched", signer: "agent", network: "BSC testnet" },
  bridge: { title: "Bridge", settlement: "external", signer: "owner", network: "BNB Chain mainnet" },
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
  return step.kind === "pay" || step.kind === "bridge" ? step.recipient : null;
}
