import { formatAmount, parseAmount } from "@hushpot/domain";

export type AmountReview =
  | { status: "ready"; amount: bigint }
  | { status: "incomplete" | "insufficient"; message: string };

export function reviewAmount(input: string, available: bigint): AmountReview {
  const amount = parseAmount(input, "USDC");
  if (amount === null) return { status: "incomplete", message: "Enter an amount, such as 5000 or 1250.50." };
  if (amount === 0n) return { status: "incomplete", message: "Enter an amount above zero." };
  if (amount > available) {
    return {
      status: "insufficient",
      message: `You have ${formatAmount(available, "USDC")} test USDC. Enter less, or get more test money.`,
    };
  }
  return { status: "ready", amount };
}
