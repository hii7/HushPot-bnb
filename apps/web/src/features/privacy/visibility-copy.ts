import { VISIBILITY, type Access, type PrivateField, type Viewer } from "@hushpot/domain";

export const VIEWER_LABELS: Record<Viewer, string> = {
  public: "Public",
  agent: "AI agent",
  recipient: "Recipient",
  accountant: "Accountant",
  owner: "Owner",
};

export const FIELD_COPY: Record<PrivateField, { label: string; detail: string }> = {
  strategy: { label: "A strategy that has not run", detail: "Wallets, steps, rules and schedule" },
  addresses: { label: "Wallets in a run", detail: "The first run shows the steps and who they pay" },
  timing: { label: "Time and number of payments", detail: "Every run is a public transaction" },
  "wrap-amount": { label: "Amount you make private", detail: "When test USDC becomes private USDC" },
  "fixed-amount": { label: "Fixed pay", detail: "Set by the owner, such as a salary" },
  "capped-amount": { label: "Changing bill", detail: "Filled in when the flow runs" },
  "step-cap": { label: "Limit on each step", detail: "The most a step can pay" },
  pot: { label: "Money in the pot", detail: "What the flow has left to spend" },
  "unpaid-step": { label: "Steps that paid 0", detail: "Over the limit, or not enough in the pot" },
};

export const ACCESS_LABELS: Record<Access, string> = {
  visible: "Visible",
  "own-only": "Own payment",
  hidden: "Private",
};

export const PRIVATE_FIELDS = Object.keys(VISIBILITY) as PrivateField[];
