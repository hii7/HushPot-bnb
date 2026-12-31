import type { BridgeOrder } from "@hushpot/application";
import { formatAmount } from "@hushpot/domain";
import { formatUnits } from "@/shared/lib/token-units";

export function describeOrder({ token, amount }: BridgeOrder): string {
  return `${formatUnits(amount, token.decimals)} ${token.symbol}`;
}

export function formatPrivate(amount: bigint): string {
  return `${formatAmount(amount, "cUSDC")} cUSDC`;
}

export function formatWait(seconds: number): string {
  if (seconds < 90) return `About ${Math.ceil(seconds)} seconds`;
  return `About ${Math.round(seconds / 60)} minutes`;
}
