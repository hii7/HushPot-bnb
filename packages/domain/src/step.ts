import type { Address } from "./address";
import type { TokenSymbol } from "./token";

export type StepKind = "pay" | "swap" | "yield" | "bridge";

export type AmountRule = "fixed" | "capped";

export type BridgeChain = "Base" | "Arbitrum" | "Ethereum";

type StepBase = {
  id: string;
  label: string;
  rule: AmountRule;
  limit: bigint;
};

export type PayStep = StepBase & { kind: "pay"; recipient: Address };

export type SwapStep = StepBase & { kind: "swap"; receive: Exclude<TokenSymbol, "USDC" | "cUSDC"> };

export type YieldStep = StepBase & { kind: "yield"; vault: string };

export type BridgeStep = StepBase & { kind: "bridge"; chain: BridgeChain; recipient: Address };

export type Step = PayStep | SwapStep | YieldStep | BridgeStep;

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

export function stepRecipient(step: Step): Address | null {
  return step.kind === "pay" || step.kind === "bridge" ? step.recipient : null;
}
