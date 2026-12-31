import { fail, succeed, type Result, type WalletFailure } from "@hushpot/application";
import type { Abi, Address, Hex, Log, PublicClient, TransactionReceipt } from "viem";
import type { BrowserWallet } from "./browser-wallet";
import { declinedTogether, readContractFailure } from "./contract-failure";

export type ContractCall = { address: Address; abi: Abi; functionName: string; args: readonly unknown[] };

const BATCH_TIMEOUT_MS = 180_000;

function withMargin(gas: bigint): bigint {
  return (gas * 13n) / 10n;
}

export class Transactions {
  private offersTogether = true;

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
      const { account } = signer.value;
      const { request } = await this.reader.simulateContract({ ...call, account });
      const gas = withMargin(await this.reader.estimateContractGas({ ...call, account }));
      const hash = await signer.value.writeContract({ ...request, gas } as Parameters<typeof signer.value.writeContract>[0]);
      return await this.confirm(hash);
    } catch (error) {
      return fail(readContractFailure(error) as Failure);
    }
  }

  async sendTogether<Failure extends string = WalletFailure>(
    calls: readonly ContractCall[],
  ): Promise<Result<Log[], Failure | WalletFailure | "separately">> {
    if (!this.offersTogether || !(await this.wallet.confirmsTogether())) return fail("separately");
    const signer = await this.wallet.signer();
    if (!signer.ok) return signer;
    try {
      const { id } = await signer.value.sendCalls({
        calls: calls.map(({ address, ...call }) => ({ to: address, ...call })),
        forceAtomic: true,
      });
      const { status, receipts = [] } = await signer.value.waitForCallsStatus({ id, timeout: BATCH_TIMEOUT_MS });
      return status === "success" ? succeed(receipts.flatMap(({ logs }) => logs as Log[])) : fail("unavailable");
    } catch (error) {
      if (!declinedTogether(error)) return fail(readContractFailure(error) as Failure);
      this.offersTogether = false;
      return fail("separately");
    }
  }

  private async confirm(hash: Hex): Promise<Result<TransactionReceipt, WalletFailure>> {
    const receipt = await this.reader.waitForTransactionReceipt({ hash });
    return receipt.status === "success" ? succeed(receipt) : fail("unavailable");
  }
}
