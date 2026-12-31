import {
  MINIMUM_EARN_DEPOSIT,
  type BridgeFailure,
  type EarnFailure,
  type FlowFailure,
  type FundFailure,
  type PublishFailure,
  type RunFailure,
  type WalletFailure,
} from "@hushpot/application";
import { formatUsdt } from "@/shared/lib/format-usdt";

export type FailureCopy = { title: string; nextStep: string };

export const WALLET_FAILURES: Record<WalletFailure, FailureCopy> = {
  "no-wallet": {
    title: "No wallet is connected",
    nextStep: "Connect your browser wallet, then try again.",
  },
  rejected: {
    title: "You closed the request in your wallet",
    nextStep: "Nothing was sent. Try again when you are ready to confirm it.",
  },
  "wrong-network": {
    title: "Your wallet is on another network",
    nextStep: "Switch it to BSC testnet, then try again.",
  },
  "no-gas": {
    title: "Your wallet has no test BNB for the fee",
    nextStep: "Get free test BNB from the BNB Chain faucet, then try again.",
  },
  unavailable: {
    title: "The network did not answer in time",
    nextStep: "Your money has not been lost. Check your wallet activity, then try again in a minute.",
  },
};

export const FLOW_FAILURES: Record<FlowFailure, FailureCopy> = {
  ...WALLET_FAILURES,
  "not-owner": {
    title: "This wallet does not control the flow",
    nextStep: "Switch to the wallet that published it, then try again.",
  },
  "not-found": {
    title: "We could not find this flow",
    nextStep: "Go back to your flows and open it again.",
  },
  revoked: {
    title: "This flow was revoked",
    nextStep: "It cannot run again. Withdraw what is left in the pot, or compose a new flow.",
  },
};

export const FUND_FAILURES: Record<FundFailure, FailureCopy> = {
  ...FLOW_FAILURES,
  "insufficient-balance": {
    title: "Your private balance is lower than that",
    nextStep: "Enter a smaller amount, or make more funds private first.",
  },
};

export const RUN_FAILURES: Record<RunFailure, FailureCopy> = {
  ...FLOW_FAILURES,
  expired: {
    title: "This flow has ended",
    nextStep: "Its end date has passed, so no money moved. Compose a new flow to keep paying.",
  },
  "too-early": {
    title: "It is too soon to run again",
    nextStep: "This flow already ran in this period, so no money moved. Close this and check the next run date.",
  },
  "needs-approval": {
    title: "This run needs your approval",
    nextStep: "No money moved. Close this, choose Approve next run, then start it again.",
  },
  "wrong-recipient": {
    title: "Rejected: that wallet is not on this flow",
    nextStep:
      "No money moved, for any step. Recipients were locked when you published. Go back to the locked recipient to run it.",
  },
  "missing-amount": {
    title: "An amount is missing",
    nextStep: "No money moved. Enter an amount for every step that asks for one, then run it again.",
  },
};

export const PUBLISH_FAILURES: Record<PublishFailure, FailureCopy> = {
  ...FUND_FAILURES,
  "invalid-draft": {
    title: "Something in this flow still needs fixing",
    nextStep: "Nothing was published. Go back to the canvas and fix what is marked.",
  },
};

export const EARN_FAILURES: Record<Exclude<EarnFailure, "offline">, string> = {
  "below-minimum": `Deposit at least ${formatUsdt(MINIMUM_EARN_DEPOSIT)}`,
  "insufficient-balance": "That is more than your test USDT",
  unavailable: "That did not go through. Nothing moved, so you can try again",
};

export const BRIDGE_FAILURES: Record<BridgeFailure, string> = {
  "no-tokens": "NEAR Intents did not send its list of tokens. Try again in a moment",
  "no-quote": "NEAR Intents gave no quote. Try a larger amount or another token",
};
