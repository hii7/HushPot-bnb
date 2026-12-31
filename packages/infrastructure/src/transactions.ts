import { fail, succeed, type Result, type WalletFailure } from "@hushpot/application";
import type { Abi, Address, Hex, PublicClient, TransactionReceipt } from "viem";
import type { BrowserWallet } from "./browser-wallet";
import { readContractFailure } from "./contract-failure";

export type ContractCall = { address: Address; abi: Abi; functionName: string; args: readonly unknown[] };

export class Transactions {
  constructor(
    private readonly reader: PublicClient,
    private readonly wallet: BrowserWallet,
  ) {}

  async send<Failure extends string = WalletFailure>(
    call: ContractCall,
  ): Promise<Result<TransactionReceipt, Failure | WalletFailure>> {
    const signer = await this.wallet.signer();
    if (!signer.ok) return signer;
    try {
      const { request } = await this.reader.simulateContract({ ...call, account: signer.value.account });
      const hash = await signer.value.writeContract(request as Parameters<typeof signer.value.writeContract>[0]);
      return await this.confirm(hash);
    } catch (error) {
      return fail(readContractFailure(error) as Failure);
    }
  }

  private async confirm(hash: Hex): Promise<Result<TransactionReceipt, WalletFailure>> {
    const receipt = await this.reader.waitForTransactionReceipt({ hash });
    return receipt.status === "success" ? succeed(receipt) : fail("unavailable");
  }
}
