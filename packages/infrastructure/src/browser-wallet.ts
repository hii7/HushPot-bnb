import { fail, succeed, type Result, type WalletConnector, type WalletFailure, type WalletSession } from "@hushpot/application";
import {
  createWalletClient,
  custom,
  getAddress,
  numberToHex,
  type Account,
  type Chain,
  type EIP1193Provider,
  type Transport,
  type WalletClient,
} from "viem";
import { describeChain } from "./chain";
import { readWalletFailure } from "./contract-failure";
import type { Deployment } from "./deployments";

const UNKNOWN_CHAIN_CODE = 4902;

export type SigningClient = WalletClient<Transport, Chain, Account>;

export class BrowserWallet implements WalletConnector {
  readonly chain: Chain;

  constructor(
    private readonly deployment: Deployment,
    readonly provider: EIP1193Provider | undefined,
  ) {
    this.chain = describeChain(deployment);
  }

  isInstalled(): boolean {
    return this.provider !== undefined;
  }

  async current(): Promise<WalletSession | null> {
    if (!this.provider) return null;
    const [account] = await this.provider.request({ method: "eth_accounts" });
    if (!account) return null;
    const chainId = Number(await this.provider.request({ method: "eth_chainId" }));
    return { account: getAddress(account), onRightNetwork: chainId === this.deployment.chainId };
  }

  async connect(): Promise<Result<WalletSession, WalletFailure>> {
    return this.attempt((provider) => provider.request({ method: "eth_requestAccounts" }));
  }

  async switchNetwork(): Promise<Result<WalletSession, WalletFailure>> {
    const chainId = numberToHex(this.deployment.chainId);
    return this.attempt(async (provider) => {
      try {
        await provider.request({ method: "wallet_switchEthereumChain", params: [{ chainId }] });
      } catch (error) {
        if ((error as { code?: number }).code !== UNKNOWN_CHAIN_CODE) throw error;
        const { name, nativeCurrency, rpcUrls, blockExplorers } = this.chain;
        await provider.request({
          method: "wallet_addEthereumChain",
          params: [
            {
              chainId,
              chainName: name,
              nativeCurrency,
              rpcUrls: rpcUrls.default.http,
              blockExplorerUrls: blockExplorers ? [blockExplorers.default.url] : undefined,
            },
          ],
        });
      }
    });
  }

  watch(onChange: () => void): () => void {
    this.provider?.on("accountsChanged", onChange);
    this.provider?.on("chainChanged", onChange);
    return () => {
      this.provider?.removeListener("accountsChanged", onChange);
      this.provider?.removeListener("chainChanged", onChange);
    };
  }

  async signer(): Promise<Result<SigningClient, WalletFailure>> {
    const session = await this.current();
    if (!this.provider || !session) return fail("no-wallet");
    if (!session.onRightNetwork) return fail("wrong-network");
    return succeed(
      createWalletClient({ account: session.account, chain: this.chain, transport: custom(this.provider) }),
    );
  }

  async confirmsTogether(): Promise<boolean> {
    const signer = await this.signer();
    if (!signer.ok) return false;
    try {
      const { atomic } = await signer.value.getCapabilities({ chainId: this.chain.id });
      return atomic?.status === "supported" || atomic?.status === "ready";
    } catch {
      return false;
    }
  }

  private async attempt(
    request: (provider: EIP1193Provider) => Promise<unknown>,
  ): Promise<Result<WalletSession, WalletFailure>> {
    if (!this.provider) return fail("no-wallet");
    try {
      await request(this.provider);
      const session = await this.current();
      return session ? succeed(session) : fail("no-wallet");
    } catch (error) {
      return fail(readWalletFailure(error));
    }
  }
}
