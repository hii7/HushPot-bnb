import type { FheChain } from "@zama-fhe/sdk/chains";
import { LOCAL_CHAIN_ID, type Deployment } from "./deployments";

const FORGE_STACK = {
  gatewayChainId: 100733346448153,
  verifyingContractAddressDecryption: "0xEaaA2FC6BC259dF015Aa7Dc8e59e0B67df622721",
  verifyingContractAddressInputVerification: "0x6189F6c0c3E40B4a3c72ec86262295D78d845297",
} as const;

export function isLocal({ chainId }: Pick<Deployment, "chainId">): boolean {
  return chainId === LOCAL_CHAIN_ID;
}

export async function describeFheChain(deployment: Deployment): Promise<FheChain> {
  const { anvil, bscTestnet } = await import("@zama-fhe/sdk/chains");
  const preset = isLocal(deployment) ? { ...anvil, ...FORGE_STACK } : bscTestnet;
  return { ...preset, network: deployment.rpcUrls[0] } as FheChain;
}
