import type { FlowDraft } from "@hushpot/domain";

export const EMPTY_DRAFT: FlowDraft = {
  name: "",
  agent: null,
  accountant: null,
  steps: [],
  pot: 0n,
  expiresInDays: 180,
  intervalDays: 30,
};

export const STARTER_DRAFT: FlowDraft = {
  ...EMPTY_DRAFT,
  name: "Monthly team pay",
  steps: [
    { id: "teammate", kind: "pay", label: "Teammate", rule: "fixed", limit: 0n, recipient: "0x" },
    { id: "supplier", kind: "pay", label: "Supplier", rule: "capped", limit: 0n, recipient: "0x" },
  ],
};
