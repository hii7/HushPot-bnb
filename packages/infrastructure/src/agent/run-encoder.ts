import type { Address, Flow } from "@hushpot/domain";
import type { ZamaSDK } from "@zama-fhe/sdk";
import { encodeFunctionData, type Hex, type PublicClient } from "viem";
import { hushPotAbi } from "../abi/hush-pot";
import type { Deployment } from "../deployments";
import { describeStrategy } from "../flow-mapper";
import { describeFheChain, isLocal } from "../fhe-chain";

export type UnsignedRun = { chainId: number; to: Address; data: Hex; value: "0x0" };

export class RunEncoder {
  private sdk: Promise<ZamaSDK> | null = null;

  constructor(
    private readonly deployment: Deployment,
    private readonly reader: PublicClient,
  ) {}

  async encode(flow: Flow, amounts: readonly bigint[]): Promise<UnsignedRun> {
    const { handles, proof } = await this.seal(amounts, flow.agent);
    const strategy = describeStrategy(flow, flow.strategyKey, this.deployment);
    return {
      chainId: this.deployment.chainId,
      to: this.deployment.hushPot,
      data: encodeFunctionData({ abi: hushPotAbi, functionName: "run", args: [BigInt(flow.id), strategy, handles, proof] }),
      value: "0x0",
    };
  }

  private async seal(amounts: readonly bigint[], agent: Address): Promise<{ handles: readonly Hex[]; proof: Hex }> {
    if (amounts.length === 0) return { handles: [], proof: "0x" };
    this.sdk ??= this.start();
    try {
      const sdk = await this.sdk;
      const { encryptedValues, inputProof } = await sdk.encrypt({
        values: amounts.map((value) => ({ value, type: "euint64" as const })),
        contractAddress: this.deployment.hushPot,
        userAddress: agent,
      });
      return { handles: encryptedValues, proof: inputProof };
    } catch (error) {
      this.sdk = null;
      throw error;
    }
  }

  private async start(): Promise<ZamaSDK> {
    const [{ ZamaSDK, cleartext, createConfig }, { ViemProvider }, { node }, chain] = await Promise.all([
      import("@zama-fhe/sdk"),
      import("@zama-fhe/sdk/viem"),
      import("@zama-fhe/sdk/node"),
      describeFheChain(this.deployment),
    ]);
    return new ZamaSDK(
      createConfig({
        chains: [chain],
        provider: new ViemProvider({ publicClient: this.reader }),
        relayers: { [chain.id]: isLocal(this.deployment) ? cleartext() : node() },
      }),
    );
  }
}
