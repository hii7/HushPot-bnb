import { createReader, describeChain, hushPotAbi, readContractFailure, type Deployment } from "@hushpot/infrastructure/agent";
import { createWalletClient, decodeFunctionData, fallback, http, isAddressEqual, type Address, type Hex } from "viem";
import type { PrivateKeyAccount } from "viem/accounts";

export type RunTransaction = { chainId: number; to: Address; data: Hex; value: Hex };

const FAILURES: Record<ReturnType<typeof readContractFailure>, string> = {
  "not-found": "This flow does not exist.",
  "not-owner": "This agent wallet is not the one registered on the flow.",
  revoked: "The owner revoked this flow.",
  expired: "This flow has ended.",
  "too-early": "This flow already ran in this period.",
  "needs-approval": "The owner has to approve the next run first.",
  "wrong-recipient": "A recipient is not the one the owner locked.",
  "missing-amount": "The number of amounts does not match the flow.",
  "no-gas": "The agent wallet has no test BNB for the network fee.",
  "no-wallet": "The agent wallet could not be used.",
  "wrong-network": "The transaction is for a different network.",
  rejected: "The transaction was rejected.",
  unavailable: "The network did not accept the transaction. Ask the HushPot run tool for a fresh one and try again.",
};

export class RunSigner {
  constructor(
    private readonly deployment: Deployment,
    private readonly account: PrivateKeyAccount,
  ) {}

  async signAndSend(transaction: RunTransaction): Promise<{ hash: Hex }> {
    const args = this.readRun(transaction);
    const reader = createReader(this.deployment);
    const wallet = createWalletClient({
      account: this.account,
      chain: describeChain(this.deployment),
      transport: fallback(this.deployment.rpcUrls.map((url) => http(url))),
    });
    try {
      const { request } = await reader.simulateContract({
        account: this.account,
        address: this.deployment.hushPot,
        abi: hushPotAbi,
        functionName: "run",
        args,
      });
      const hash = await wallet.writeContract(request);
      const receipt = await reader.waitForTransactionReceipt({ hash });
      if (receipt.status !== "success") throw new Error("reverted");
      return { hash };
    } catch (error) {
      throw new Error(FAILURES[readContractFailure(error)]);
    }
  }

  private readRun({ chainId, to, data, value }: RunTransaction) {
    if (chainId !== this.deployment.chainId) throw new Error(`Refused: only chain ${this.deployment.chainId} is allowed.`);
    if (!isAddressEqual(to, this.deployment.hushPot)) throw new Error("Refused: the transaction is not for the HushPot contract.");
    if (BigInt(value) !== 0n) throw new Error("Refused: the transaction would send BNB.");
    try {
      const call = decodeFunctionData({ abi: hushPotAbi, data });
      if (call.functionName === "run") return call.args;
    } catch {
      throw new Error("Refused: the transaction is not a HushPot call.");
    }
    throw new Error("Refused: this signer can only run a flow.");
  }
}
