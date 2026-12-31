import { fail, succeed, type Result, type WalletFailure } from "@hushpot/application";
import type { Address } from "@hushpot/domain";
import type { ZamaSDK } from "@zama-fhe/sdk";
import type { Hex, PublicClient } from "viem";
import type { BrowserWallet } from "./browser-wallet";
import { readWalletFailure } from "./contract-failure";
import type { Deployment } from "./deployments";
import { describeFheChain, isLocal } from "./fhe-chain";

export type SealedValue = { handle: Hex; contract: Address };

export function isUnset(handle: Hex): boolean {
  return BigInt(handle) === 0n;
}

export class ZamaClient {
  private session: { account: Address; sdk: Promise<ZamaSDK> } | null = null;

  constructor(
    private readonly deployment: Deployment,
    private readonly reader: PublicClient,
    private readonly wallet: BrowserWallet,
  ) {}

  async connect(): Promise<Result<ZamaSDK, WalletFailure>> {
    const signer = await this.wallet.signer();
    if (!signer.ok) return signer;
    const { account } = signer.value;
    if (this.session?.account !== account.address) {
      this.session = { account: account.address, sdk: this.start(signer.value) };
    }
    try {
      return succeed(await this.session.sdk);
    } catch {
      this.session = null;
      return fail("unavailable");
    }
  }

  async open(values: readonly SealedValue[]): Promise<Result<Map<Hex, bigint>, WalletFailure>> {
    const opened = new Map<Hex, bigint>(values.filter(({ handle }) => isUnset(handle)).map(({ handle }) => [handle, 0n]));
    const sealed = values.filter(({ handle }) => !opened.has(handle));
    if (sealed.length === 0) return succeed(opened);

    const sdk = await this.connect();
    if (!sdk.ok) return sdk;
    try {
      await sdk.value.permits.grantPermit([this.deployment.privateUsdc, this.deployment.hushPot]);
      const clear = await sdk.value.decryption.decryptValues(
        sealed.map(({ handle, contract }) => ({ encryptedValue: handle, contractAddress: contract })),
      );
      for (const { handle } of sealed) {
        const value = clear[handle];
        if (typeof value === "bigint") opened.set(handle, value);
      }
      return succeed(opened);
    } catch (error) {
      return fail(readWalletFailure(error));
    }
  }

  private async start(walletClient: Parameters<typeof import("@zama-fhe/sdk/viem").createConfig>[0]["walletClient"]) {
    const [{ ZamaSDK, cleartext }, { createConfig }, { web }] = await Promise.all([
      import("@zama-fhe/sdk"),
      import("@zama-fhe/sdk/viem"),
      import("@zama-fhe/sdk/web"),
    ]);
    const chain = await describeFheChain(this.deployment);
    return new ZamaSDK(
      createConfig({
        chains: [chain],
        publicClient: this.reader,
        walletClient,
        relayers: { [chain.id]: isLocal(this.deployment) ? cleartext() : web() },
        runtime: { singleThread: true },
      }),
    );
  }
}
