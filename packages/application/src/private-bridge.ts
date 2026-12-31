import type { Result } from "./result";

export type BridgeToken = { id: string; symbol: string; chain: string; decimals: number };

export type BridgeOrder = { token: BridgeToken; amount: bigint };

export type BridgeQuote = { order: BridgeOrder; arrives: bigint; atLeast: bigint; seconds: number; confidential: boolean };

export type BridgeFailure = "no-tokens" | "no-quote";

export interface BridgeQuotes {
  tokens(): Promise<Result<readonly BridgeToken[], BridgeFailure>>;
  quote(order: BridgeOrder): Promise<Result<BridgeQuote, BridgeFailure>>;
}
