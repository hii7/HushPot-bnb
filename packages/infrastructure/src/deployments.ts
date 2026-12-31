import type { Address } from "@hushpot/domain";
import bscTestnetContracts from "./bsc-testnet.json";

export const LOCAL_CHAIN_ID = 31337;

export type Deployment = {
  chainId: number;
  chainName: string;
  rpcUrls: readonly string[];
  explorer: string | null;
  usdc: Address;
  privateUsdc: Address;
  hushPot: Address;
  swap: Address;
  privateBnb: Address;
  earn: Address;
  privateShare: Address;
};

export const BSC_TESTNET = {
  chainId: 97,
  chainName: "BSC testnet",
  rpcUrls: ["https://bsc-testnet-rpc.publicnode.com", "https://bsc-testnet.bnbchain.org"],
  explorer: "https://testnet.bscscan.com",
  usdc: "0xF468c93b4F9c5Fc72698d0674B7C5c61ceD124DC",
  privateUsdc: "0xbD875FBC6048461f703691793049Da082CeF9e78",
} as const;

type OwnContracts = Pick<Deployment, "hushPot" | "swap" | "privateBnb" | "earn" | "privateShare">;

const OWN_CONTRACTS = bscTestnetContracts as OwnContracts | null;

export function resolveDeployment(override?: string): Deployment | null {
  if (override) return JSON.parse(override) as Deployment;
  return OWN_CONTRACTS && { ...BSC_TESTNET, ...OWN_CONTRACTS };
}
