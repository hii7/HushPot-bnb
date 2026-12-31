import { MINIMUM_EARN_DEPOSIT, type EarnFailure } from "@hushpot/application";
import { formatAmount } from "@hushpot/domain";
import type { EarnActivity } from "./use-private-earn";

export const EARN_FAILURES: Record<Exclude<EarnFailure, "offline">, string> = {
  "below-minimum": `Deposit at least ${formatAmount(MINIMUM_EARN_DEPOSIT, "USDC", 0)} USDT`,
  "insufficient-balance": "That is more than your test USDT",
  unavailable: "That did not go through. Nothing moved, so you can try again",
};

export const ACTIVITY_LABELS: Record<EarnActivity, string> = {
  opening: "Opening",
  approving: "Approving",
  skipping: "Skipping ahead",
  proving: "Building the proof on this device",
  sending: "Sending",
};

export const EARN_FACTS = [
  { title: "Public", text: "Your deposit: the wallet and the amount." },
  { title: "Private", text: "Which deposit a withdrawal came from. A matching amount can still hint at it." },
  { title: "Yours alone", text: "Your agent has no key and no access to this money." },
];
