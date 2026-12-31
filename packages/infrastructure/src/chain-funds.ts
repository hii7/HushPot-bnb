import { fail, succeed, type Balances, type FeeReader, type FundsReader, type FundsWriter, type Result, type WalletFailure } from "@hushpot/application";
import type { Address } from "@hushpot/domain";
import { erc20Abi, type PublicClient } from "viem";
import { confidentialWrapperAbi } from "./abi/confidential-wrapper";
import { testUsdcAbi } from "./abi/test-usdc";
import { readWalletFailure } from "./contract-failure";
import type { Deployment } from "./deployments";
import type { Transactions } from "./transactions";
import type { ZamaClient } from "./zama-client";

export class ChainFunds implements FundsReader, FundsWriter, FeeReader {
  constructor(
    private readonly deployment: Deployment,
    private readonly reader: PublicClient,
    private readonly zama: ZamaClient,
    private readonly transactions: Transactions,
  ) {}

  async read(account: Address): Promise<Balances> {
    const publicUsdc = await this.reader.readContract({
      address: this.deployment.usdc,
      abi: testUsdcAbi,
      functionName: "balanceOf",
      args: [account],
    });
    return { publicUsdc, privateUsdc: null };
  }

  feeBalance(account: Address): Promise<bigint> {
    return this.reader.getBalance({ address: account });
  }

  async openPrivate(account: Address): Promise<Result<bigint, WalletFailure>> {
    const contract = this.deployment.privateUsdc;
    const handle = await this.reader.readContract({
      address: contract,
      abi: confidentialWrapperAbi,
      functionName: "confidentialBalanceOf",
      args: [account],
    });
    const opened = await this.zama.open([{ handle, contract }]);
    return opened.ok ? succeed(opened.value.get(handle) ?? 0n) : opened;
  }

  async mint(account: Address, amount: bigint): Promise<Result<null, WalletFailure>> {
    const sent = await this.transactions.send({
      address: this.deployment.usdc,
      abi: testUsdcAbi,
      functionName: "mint",
      args: [account, amount],
    });
    return sent.ok ? succeed(null) : sent;
  }

  async makePrivate(account: Address, amount: bigint): Promise<Result<null, WalletFailure | "insufficient-balance">> {
    const { usdc, privateUsdc } = this.deployment;
    if ((await this.read(account)).publicUsdc < amount) return fail("insufficient-balance");
    const together = await this.transactions.sendTogether([
      { address: usdc, abi: erc20Abi, functionName: "approve", args: [privateUsdc, amount] },
      { address: privateUsdc, abi: confidentialWrapperAbi, functionName: "wrap", args: [account, amount] },
    ]);
    if (together.ok) return succeed(null);
    if (together.error !== "separately") return fail(together.error);
    const sdk = await this.zama.connect();
    if (!sdk.ok) return sdk;
    try {
      await sdk.value.createWrappedToken(this.deployment.privateUsdc).shield(amount);
      return succeed(null);
    } catch (error) {
      if (error instanceof Error && error.name === "InsufficientERC20BalanceError") return fail("insufficient-balance");
      return fail(readWalletFailure(error));
    }
  }
}
