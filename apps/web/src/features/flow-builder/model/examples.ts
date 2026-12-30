import type { FlowDraft } from "@hushpot/domain";
import { previewAccounts } from "@/composition/preview-accounts";

const USDC = 1_000_000n;

export const EMPTY_DRAFT: FlowDraft = {
  name: "",
  agent: null,
  accountant: null,
  steps: [],
  pot: 0n,
  expiresInDays: 180,
  intervalDays: 30,
};

export const EXAMPLE_DRAFT: FlowDraft = {
  name: "January team pay",
  agent: previewAccounts.agent,
  accountant: previewAccounts.accountant,
  steps: [
    { id: "budi", kind: "pay", label: "Budi", rule: "fixed", limit: 1_200n * USDC, recipient: previewAccounts.budi },
    { id: "sari", kind: "pay", label: "Sari", rule: "fixed", limit: 1_450n * USDC, recipient: previewAccounts.sari },
    { id: "joko", kind: "pay", label: "Joko", rule: "fixed", limit: 980n * USDC, recipient: previewAccounts.joko },
    {
      id: "supplier",
      kind: "pay",
      label: "Cable Store",
      rule: "capped",
      limit: 500n * USDC,
      recipient: previewAccounts.supplier,
    },
  ],
  pot: 4_500n * USDC,
  expiresInDays: 180,
  intervalDays: 30,
};
