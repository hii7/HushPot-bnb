import type { FlowFailure, FundFailure, RunFailure } from "@hushpot/application";

export type FailureCopy = { title: string; nextStep: string };

export const FLOW_FAILURES: Record<FlowFailure, FailureCopy> = {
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
