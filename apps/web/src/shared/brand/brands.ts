import type { StaticImageData } from "next/image";
import type { BridgeChain, StepKind, TokenSymbol } from "@hushpot/domain";
import arbitrum from "./logos/arbitrum.png";
import base from "./logos/base.svg";
import bnb from "./logos/bnb.svg";
import claude from "./logos/claude.svg";
import cursor from "./logos/cursor.svg";
import ethereum from "./logos/ethereum.svg";
import mcp from "./logos/mcp.svg";
import near from "./logos/near.svg";
import opencode from "./logos/opencode.svg";
import pancakeswap from "./logos/pancakeswap.svg";
import privacyPools from "./logos/privacy-pools.svg";
import usdc from "./logos/usdc.svg";
import usdt from "./logos/usdt.svg";
import windsurf from "./logos/windsurf.svg";
import zama from "./logos/zama.png";

export type BrandName =
  | "arbitrum"
  | "base"
  | "bnb"
  | "claude"
  | "cursor"
  | "ethereum"
  | "mcp"
  | "near"
  | "opencode"
  | "pancakeswap"
  | "privacy-pools"
  | "usdc"
  | "usdt"
  | "windsurf"
  | "zama";

export type Brand = { label: string; logo: StaticImageData; fillsFrame: boolean };

export const BRANDS: Record<BrandName, Brand> = {
  arbitrum: { label: "Arbitrum", logo: arbitrum, fillsFrame: true },
  base: { label: "Base", logo: base, fillsFrame: false },
  bnb: { label: "BNB Chain", logo: bnb, fillsFrame: false },
  claude: { label: "Claude", logo: claude, fillsFrame: false },
  cursor: { label: "Cursor", logo: cursor, fillsFrame: false },
  ethereum: { label: "Ethereum", logo: ethereum, fillsFrame: false },
  mcp: { label: "Model Context Protocol", logo: mcp, fillsFrame: false },
  near: { label: "NEAR Intents", logo: near, fillsFrame: false },
  opencode: { label: "OpenCode", logo: opencode, fillsFrame: false },
  pancakeswap: { label: "PancakeSwap", logo: pancakeswap, fillsFrame: false },
  "privacy-pools": { label: "Privacy Pools", logo: privacyPools, fillsFrame: false },
  usdc: { label: "USDC", logo: usdc, fillsFrame: true },
  usdt: { label: "USDT", logo: usdt, fillsFrame: true },
  windsurf: { label: "Windsurf", logo: windsurf, fillsFrame: false },
  zama: { label: "Zama", logo: zama, fillsFrame: true },
};

export const TOKEN_BRANDS: Record<TokenSymbol, BrandName> = { USDC: "usdc", cUSDC: "usdc", cBNB: "bnb" };

export const CHAIN_BRANDS: Record<BridgeChain, BrandName> = {
  Arbitrum: "arbitrum",
  Base: "base",
  Ethereum: "ethereum",
};

export const AGENT_BRANDS: readonly BrandName[] = ["claude", "cursor", "opencode", "windsurf"];

export type StepBrand = { brand: BrandName | "hushpot"; label: string; privacy: BrandName; surface: string; tint: string; accent: string };

export const STEP_BRANDS: Record<StepKind, StepBrand> = {
  pay: { brand: "zama", label: "Zama", privacy: "zama", surface: "bg-pay", tint: "var(--color-pay)", accent: "#d99a00" },
  swap: { brand: "pancakeswap", label: "PancakeSwap", privacy: "zama", surface: "bg-swap", tint: "var(--color-swap)", accent: "#17a2b3" },
  yield: { brand: "hushpot", label: "Preview vault", privacy: "zama", surface: "bg-earn", tint: "var(--color-earn)", accent: "#e07a2f" },
  bridge: { brand: "near", label: "NEAR Intents", privacy: "near", surface: "bg-bridge", tint: "var(--color-bridge)", accent: "#12a066" },
};
