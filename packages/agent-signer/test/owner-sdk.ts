import { describeFheChain, type Deployment } from "@hushpot/infrastructure/agent";
import { cleartext, ZamaSDK } from "@zama-fhe/sdk";
import { createConfig } from "@zama-fhe/sdk/viem";
import type { PublicClient, WalletClient } from "viem";

export async function openOwnerSdk(
  deployment: Deployment,
  publicClient: PublicClient,
  walletClient: WalletClient,
): Promise<ZamaSDK> {
  const chain = await describeFheChain(deployment);
  return new ZamaSDK(createConfig({ chains: [chain], publicClient, walletClient, relayers: { [chain.id]: cleartext() } }));
}
