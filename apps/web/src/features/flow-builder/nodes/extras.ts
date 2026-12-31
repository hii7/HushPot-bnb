import type { BrandName } from "@/shared/brand/brands";

export type ExtraId = "private-earn" | "private-bridge";

export type Extra = {
  title: string;
  purpose: string;
  detail: string;
  logo: BrandName;
  partner: BrandName;
  safeguard: string;
  takes: string;
  yields: string;
  accent: string;
  surface: string;
  feeds?: string;
};

export const EXTRAS: Record<ExtraId, Extra> = {
  "private-earn": {
    title: "Private Earn",
    purpose: "Aave yield on a simulated mainnet",
    detail: "Privacy Pools and Aave",
    logo: "usdt",
    partner: "privacy-pools",
    safeguard: "private with Privacy Pools",
    takes: "USDT",
    yields: "Aave",
    accent: "#26a17b",
    surface: "bg-ok-soft",
  },
  "private-bridge": {
    title: "Bridge",
    purpose: "A token from another chain, in as cUSDC",
    detail: "More than 150 tokens, as cUSDC",
    logo: "near",
    partner: "near",
    safeguard: "live quote from NEAR Intents",
    takes: "Any token",
    yields: "cUSDC",
    accent: "#12a066",
    surface: "bg-bridge",
    feeds: "Fills the pot",
  },
};

export const EXTRA_IDS: readonly ExtraId[] = ["private-earn", "private-bridge"];

export function isExtraId(value: string | null | undefined): value is ExtraId {
  return EXTRA_IDS.some((id) => id === value);
}
