import { TOKENS, type TokenSymbol } from "./token";

const AMOUNT_PATTERN = /^(\d+|\d{1,3}(,\d{3})+)(\.\d+)?$/;

export function parseAmount(input: string, token: TokenSymbol): bigint | null {
  const value = input.trim();
  if (!AMOUNT_PATTERN.test(value)) return null;
  const { decimals } = TOKENS[token];
  const [whole = "0", fraction = ""] = value.replaceAll(",", "").split(".");
  if (fraction.length > decimals) return null;
  return BigInt(whole + fraction.padEnd(decimals, "0"));
}

export function formatAmount(units: bigint, token: TokenSymbol, minimumFraction = 2): string {
  const { decimals } = TOKENS[token];
  const digits = units.toString().padStart(decimals + 1, "0");
  const whole = digits.slice(0, -decimals).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  const fraction = digits.slice(-decimals).replace(/0+$/, "").padEnd(minimumFraction, "0");
  return fraction ? `${whole}.${fraction}` : whole;
}

export function sumAmounts(amounts: readonly bigint[]): bigint {
  return amounts.reduce((total, amount) => total + amount, 0n);
}
