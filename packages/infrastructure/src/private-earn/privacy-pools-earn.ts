import {
  EvmPoolSession,
  HTTPClient,
  HttpASPDataProvider,
  PoolSessionBuilder,
  PoseidonHashService,
  type KeystoreManager,
  type Note,
  type PreparedTransaction,
} from "@0xbow/privacy-pools-v2-sdk";
import {
  fail,
  MINIMUM_EARN_DEPOSIT,
  succeed,
  type EarnFailure,
  type EarnPosition,
  type EarnSimulation,
  type EarnStage,
  type PrivateEarn,
  type Result,
} from "@hushpot/application";
import { numberToHex, parseAbi, type Address } from "viem";
import { generatePrivateKey, privateKeyToAccount } from "viem/accounts";
import { ASP_URL, BNB_CHAIN_ID, POOL, POOL_START_BLOCK, RELAYER, USDT_YIELD } from "./addresses";
import { CircuitLibrary } from "./circuit-library";
import { derivePoolKeys } from "./pool-keys";
import { SimulatedMainnet, type PoolCall } from "./simulated-mainnet";
import { SimulatedReview } from "./simulated-review";
import { SimulationRecord } from "./simulation-record";

const USDT_SCALE = 10n ** 12n;
const shareAbi = parseAbi(["function previewRedeem(uint256 shares) view returns (uint256)"]);

type PoolSession = Awaited<ReturnType<PoolSessionBuilder["create"]>>;
type Setup = { keys: KeystoreManager; review: SimulatedReview };
type Opened = { session: PoolSession; note: Note | null };

function toCall({ to, data, value }: PreparedTransaction): PoolCall {
  return { to, data, value: BigInt(value ?? 0) };
}

export class PrivacyPoolsEarn implements PrivateEarn, EarnSimulation {
  private readonly record: SimulationRecord;
  private readonly chain: SimulatedMainnet;
  private readonly circuits = new CircuitLibrary();
  private setup: Promise<Setup> | null = null;

  constructor(rpcUrl: string, storage: Storage) {
    this.record = new SimulationRecord(storage);
    this.chain = new SimulatedMainnet(rpcUrl, privateKeyToAccount(this.record.key));
  }

  read(): Promise<Result<EarnPosition, EarnFailure>> {
    return this.attempt(async () => succeed(await this.position()));
  }

  deposit(amount: bigint, onStage: (stage: EarnStage) => void): Promise<Result<EarnPosition, EarnFailure>> {
    return this.attempt(async () => {
      if (amount < MINIMUM_EARN_DEPOSIT) return fail("below-minimum");
      const budget = amount * USDT_SCALE;
      if (budget > (await this.chain.usdtOf(this.chain.account.address))) return fail("insufficient-balance");
      onStage("proving");
      const earn = this.earnOf((await this.open()).session);
      const { shares, maxUnderlyingIn } = await earn.deposit.sizeSharesForBudget(budget);
      const { approvalTxs, depositTx } = await earn.deposit.prepareYieldDeposit({ value: shares, maxUnderlyingIn });
      onStage("sending");
      for (const transaction of [...approvalTxs, depositTx]) await this.chain.send(toCall(transaction));
      this.record.recordDeposit(amount);
      return succeed(await this.position());
    });
  }

  withdraw(recipient: Address, onStage: (stage: EarnStage) => void): Promise<Result<bigint, EarnFailure>> {
    return this.attempt(async () => {
      onStage("proving");
      const { session, note } = await this.open();
      if (note?.status !== "ACTIVE") return fail("unavailable");
      await session.registerKeystore();
      const shares = BigInt(note.value);
      const { withdrawTx } = await this.earnOf(session).withdraw.prepareYieldWithdraw({
        inputCommitments: [note.commitment],
        amount: shares,
        amountOut: shares,
        recipient,
        feeRecipient: RELAYER,
      });
      onStage("sending");
      const before = await this.chain.usdtOf(recipient);
      await this.chain.relay(toCall(withdrawTx));
      return succeed(((await this.chain.usdtOf(recipient)) - before) / USDT_SCALE);
    });
  }

  passReview(): Promise<Result<EarnPosition, EarnFailure>> {
    return this.attempt(async () => {
      const { note } = await this.open();
      if (!note) return fail("unavailable");
      this.record.recordApproval(note.label);
      const { review } = await this.prepare();
      await this.chain.publishApprovals(await review.getRoot());
      return succeed(await this.position());
    });
  }

  skipDays(days: number): Promise<Result<EarnPosition, EarnFailure>> {
    return this.attempt(async () => {
      await this.chain.skipDays(days);
      return succeed(await this.position());
    });
  }

  newWallet(): Address {
    return privateKeyToAccount(generatePrivateKey()).address;
  }

  private async position(): Promise<EarnPosition> {
    const wallet = this.chain.account.address;
    await this.chain.fundOnce();
    const [{ note }, available] = await Promise.all([this.open(), this.chain.usdtOf(wallet)]);
    return {
      wallet,
      available: available / USDT_SCALE,
      status: !note ? "empty" : note.status === "ACTIVE" ? "earning" : "in-review",
      deposited: note ? this.record.deposited : 0n,
      worth: note ? await this.worth(BigInt(note.value)) : 0n,
    };
  }

  private async worth(shares: bigint): Promise<bigint> {
    const usdt = await this.chain.reader.readContract({
      address: USDT_YIELD.ppUSDC,
      abi: shareAbi,
      functionName: "previewRedeem",
      args: [shares],
    });
    return usdt / USDT_SCALE;
  }

  private prepare(): Promise<Setup> {
    this.setup ??= this.load().catch((error: unknown) => {
      this.setup = null;
      throw error;
    });
    return this.setup;
  }

  private async load(): Promise<Setup> {
    const [keys, hashes, forkBlock] = await Promise.all([
      derivePoolKeys(this.chain.account),
      PoseidonHashService.create(),
      this.chain.forkBlock(),
    ]);
    const live = new HttpASPDataProvider({
      aspUrl: ASP_URL,
      chainId: BNB_CHAIN_ID,
      entrypointAddress: POOL.entrypointAddress,
      httpClient: new HTTPClient({}),
    });
    return { keys, review: new SimulatedReview(live, hashes, this.record, forkBlock) };
  }

  private async open(): Promise<Opened> {
    const { keys, review } = await this.prepare();
    const session = await PoolSessionBuilder.fromConfig({
      chainId: BNB_CHAIN_ID,
      rpcUrl: this.chain.rpcUrl,
      ownerAddress: this.chain.account.address,
      deployment: POOL,
      deploymentBlock: numberToHex(POOL_START_BLOCK),
      walletInteractor: { type: "viem", walletClient: this.chain.wallet },
      relayers: [
        {
          name: "simulated",
          chainId: BNB_CHAIN_ID,
          chainType: "evm",
          status: "inactive",
          url: this.chain.rpcUrl,
          address: RELAYER,
          processorAddress: USDT_YIELD.ppRouter,
        },
      ],
      ...(await review.leafSeeds()),
    })
      .withKeystoreManager(keys)
      .withAspDataProvider(review)
      .withCircuitArtifacts(this.circuits)
      .withYieldDeployment(USDT_YIELD)
      .create();
    await session.discoverNotes();
    const { notes } = await session.exportAccount();
    const note = notes.find(({ status, value }) => (status === "ACTIVE" || status === "PENDING") && BigInt(value) > 0n);
    return { session, note: note ?? null };
  }

  private earnOf(session: PoolSession) {
    const earn = session instanceof EvmPoolSession ? session.yieldFor(USDT_YIELD.ppUSDC) : undefined;
    if (!earn) throw new Error("The USDT yield is not configured");
    return earn;
  }

  private async attempt<Value>(
    work: () => Promise<Result<Value, EarnFailure>>,
  ): Promise<Result<Value, EarnFailure>> {
    try {
      await this.chain.reader.getChainId();
    } catch {
      this.setup = null;
      return fail("offline");
    }
    try {
      return await work();
    } catch (error) {
      console.warn("Private Earn failed", error);
      return fail("unavailable");
    }
  }
}
