import { ILLUSTRATION_WALLETS } from "@/shared/brand/illustration-wallets";

export const SAMPLE_PAYMENT = {
  from: ILLUSTRATION_WALLETS.owner,
  to: ILLUSTRATION_WALLETS.budi,
  name: "Budi",
  flow: "Monthly team pay",
  amount: 1_200_000_000n,
  date: "30 Nov 2026",
} as const;
