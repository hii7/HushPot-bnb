import { createPublicClient, defineChain, fallback, http, type Chain, type PublicClient } from "viem";
import { LOCAL_CHAIN_ID, type Deployment } from "./deployments";

const MULTICALL = "0xcA11bde05977b3631167028862bE2a173976CA11";

export function describeChain({ chainId, chainName, rpcUrls, explorer }: Deployment): Chain {
  return defineChain({
    id: chainId,
    name: chainName,
    nativeCurrency: { name: "Test BNB", symbol: "tBNB", decimals: 18 },
    rpcUrls: { default: { http: rpcUrls } },
    blockExplorers: explorer ? { default: { name: "BscScan", url: explorer } } : undefined,
    contracts: chainId === LOCAL_CHAIN_ID ? undefined : { multicall3: { address: MULTICALL } },
    testnet: true,
  });
}

export function createReader(deployment: Deployment): PublicClient {
  return createPublicClient({
    chain: describeChain(deployment),
    transport: fallback(deployment.rpcUrls.map((url) => http(url))),
    pollingInterval: 1_000,
    batch: { multicall: deployment.chainId !== LOCAL_CHAIN_ID },
  });
}
