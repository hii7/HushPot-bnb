import { formatAmount } from "@hushpot/domain";

const CENT = 10_000n;

export function toCents(amount: bigint): bigint {
  return ((amount + CENT / 2n) / CENT) * CENT;
}

export function formatUsdt(amount: bigint): string {
  return `${formatAmount(toCents(amount), "USDC")} USDT`;
}
