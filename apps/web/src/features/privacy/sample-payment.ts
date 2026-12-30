import { previewAccounts } from "@/composition/preview-accounts";

export const SAMPLE_PAYMENT = {
  from: previewAccounts.owner,
  to: previewAccounts.budi,
  name: "Budi",
  flow: "Monthly team pay",
  amount: 1_200_000_000n,
  date: "30 Nov 2026",
} as const;
