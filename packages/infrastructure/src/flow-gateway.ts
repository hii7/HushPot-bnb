import {
  fail,
  succeed,
  type FlowFailure,
  type FlowWriter,
  type FundFailure,
  type NewFlow,
  type Result,
  type RunFailure,
} from "@hushpot/application";
import { stepRecipient, type Flow, type Run, type SealedStep, type StepInput } from "@hushpot/domain";
import { encodeAbiParameters, parseEventLogs, type Hex, type PublicClient } from "viem";
import { confidentialWrapperAbi } from "./abi/confidential-wrapper";
import { flowBatcherAbi } from "./abi/flow-batcher";
import { hushPotAbi } from "./abi/hush-pot";
import { readContractFailure, readWalletFailure } from "./contract-failure";
import type { Deployment } from "./deployments";
import { daysToSeconds, PAY_ACTION, ROUTE_ACTION, RULES, stepTarget, toSeconds } from "./flow-mapper";
import type { Transactions } from "./transactions";
import type { ZamaClient } from "./zama-client";

const NO_ADDRESS = "0x0000000000000000000000000000000000000000";

type Sealed = { handles: readonly Hex[]; proof: Hex };

export class FlowGateway implements FlowWriter {
  private sealedLimits: { key: string; sealed: Sealed } | null = null;

  constructor(
    private readonly deployment: Deployment,
    private readonly reader: PublicClient,
    private readonly zama: ZamaClient,
    private readonly transactions: Transactions,
  ) {}

  async rehearse(flow: NewFlow): Promise<Result<bigint, FlowFailure>> {
    const args = await this.describe(flow);
    if (!args.ok) return args;
    try {
      const call = { address: this.deployment.hushPot, abi: hushPotAbi, functionName: "createFlow" as const };
      const [gas, price] = await Promise.all([
        this.reader.estimateContractGas({ ...call, args: args.value as never, account: flow.owner }),
        this.reader.getGasPrice(),
      ]);
      return succeed(gas * price);
    } catch (error) {
      return fail(readContractFailure(error) as FlowFailure);
    }
  }

  async create(flow: NewFlow, onSealed: () => void): Promise<Result<number, FlowFailure>> {
    const args = await this.describe(flow);
    if (!args.ok) return args;
    onSealed();
    const receipt = await this.call<FlowFailure>("createFlow", args.value);
    if (!receipt.ok) return receipt;
    const [created] = parseEventLogs({ abi: hushPotAbi, eventName: "FlowCreated", logs: receipt.value.logs });
    return created ? succeed(Number(created.args.flowId)) : fail("unavailable");
  }

  async fund(flowId: number, amount: bigint): Promise<Result<null, FundFailure>> {
    const sdk = await this.zama.connect();
    if (!sdk.ok) return sdk;
    try {
      const token = sdk.value.createToken(this.deployment.privateUsdc);
      const data = encodeAbiParameters([{ type: "uint256" }], [BigInt(flowId)]);
      const { receipt } = await token.confidentialTransferAndCall(this.deployment.hushPot, amount, data);
      return receipt ? succeed(null) : fail("unavailable");
    } catch (error) {
      if (error instanceof Error && error.name === "InsufficientConfidentialBalanceError") return fail("insufficient-balance");
      return fail(readWalletFailure(error));
    }
  }

  async withdraw(flowId: number): Promise<Result<null, FlowFailure>> {
    return this.act("withdraw", flowId);
  }

  async approve(flowId: number): Promise<Result<null, FlowFailure>> {
    return this.act("approveNext", flowId);
  }

  async revoke(flowId: number): Promise<Result<null, FlowFailure>> {
    return this.act("revoke", flowId);
  }

  async run(flow: Flow, inputs: readonly StepInput[]): Promise<Result<number, RunFailure>> {
    const bySteps = new Map(inputs.map((input) => [input.stepId, input]));
    const amounts = flow.steps.filter((step) => step.rule === "capped").map((step) => bySteps.get(step.id)?.amount);
    if (amounts.some((amount) => amount === undefined)) return fail("missing-amount");

    const sealed = amounts.length > 0 ? await this.seal(amounts as bigint[], null) : succeed<Sealed>({ handles: [], proof: "0x" });
    if (!sealed.ok) return sealed;
    const targets = flow.steps.map((step) => this.statedTarget(step, bySteps.get(step.id)));
    const receipt = await this.call<RunFailure>("run", [BigInt(flow.id), targets, sealed.value.handles, sealed.value.proof]);
    if (!receipt.ok) return receipt;
    const [started] = parseEventLogs({ abi: hushPotAbi, eventName: "FlowRun", logs: receipt.value.logs });
    return started ? succeed(Number(started.args.runId)) : fail("unavailable");
  }

  async settle(flow: Flow, run: Run): Promise<Result<null, FlowFailure>> {
    const { batches } = await this.reader.readContract({
      address: this.deployment.hushPot,
      abi: hushPotAbi,
      functionName: "getRun",
      args: [BigInt(flow.id), BigInt(run.id)],
    });
    for (const [index, { progress }] of run.results.entries()) {
      const step = flow.steps[index];
      const batchId = batches[index];
      if (progress === "settled" || !step || !batchId) continue;
      const settled = await this.advance(stepTarget(step, this.deployment), batchId, flow.owner);
      if (!settled.ok) return settled;
    }
    return succeed(null);
  }

  private async advance(address: `0x${string}`, batchId: bigint, owner: `0x${string}`): Promise<Result<null, FlowFailure>> {
    const batcher = { address, abi: flowBatcherAbi } as const;
    const state = await this.reader.readContract({ ...batcher, functionName: "batchState", args: [batchId] });
    if (state === 0) {
      const sent = await this.transactions.send<FlowFailure>({ ...batcher, functionName: "dispatchBatch", args: [] });
      return sent.ok ? this.advance(address, batchId, owner) : sent;
    }
    if (state === 1) {
      const proof = await this.openBatchTotal(address, batchId);
      if (!proof.ok) return proof;
      const { total, signatures } = proof.value;
      const sent = await this.transactions.send<FlowFailure>({
        ...batcher,
        functionName: "dispatchBatchCallback",
        args: [batchId, total, signatures],
      });
      return sent.ok ? this.advance(address, batchId, owner) : sent;
    }
    const finish = state === 2 ? { functionName: "claim", args: [batchId, owner] } : { functionName: "quit", args: [batchId] };
    const sent = await this.transactions.send<FlowFailure>({ ...batcher, ...finish });
    return sent.ok ? succeed(null) : sent;
  }

  private async openBatchTotal(address: `0x${string}`, batchId: bigint) {
    const sdk = await this.zama.connect();
    if (!sdk.ok) return sdk;
    try {
      const request = await this.reader.readContract({
        address,
        abi: flowBatcherAbi,
        functionName: "unwrapRequestId",
        args: [batchId],
      });
      const handle = await this.reader.readContract({
        address: this.deployment.privateUsdc,
        abi: confidentialWrapperAbi,
        functionName: "unwrapAmount",
        args: [request],
      });
      const { clearValues, decryptionProof } = await sdk.value.decryption.decryptPublicValues([handle]);
      return succeed({ total: BigInt(clearValues[handle] ?? 0), signatures: decryptionProof });
    } catch (error) {
      return fail(readWalletFailure(error));
    }
  }

  private statedTarget(step: SealedStep, input: StepInput | undefined): `0x${string}` {
    return (stepRecipient(step) && input?.recipient) || stepTarget(step, this.deployment);
  }

  private async describe(flow: NewFlow): Promise<Result<readonly unknown[], FlowFailure>> {
    const sealed = await this.sealLimits(flow);
    if (!sealed.ok) return sealed;
    const steps = flow.steps.map((step, index) => ({
      action: step.kind === "pay" ? PAY_ACTION : ROUTE_ACTION,
      rule: RULES.indexOf(step.rule),
      target: stepTarget(step, this.deployment),
      limit: sealed.value.handles[index],
    }));
    return succeed([
      flow.agent,
      flow.accountant ?? NO_ADDRESS,
      toSeconds(flow.expiresAt),
      daysToSeconds(flow.intervalDays),
      steps,
      sealed.value.proof,
    ]);
  }

  private async sealLimits({ owner, steps }: NewFlow): Promise<Result<Sealed, FlowFailure>> {
    const limits = steps.map((step) => step.limit);
    const key = [owner, ...limits].join();
    if (this.sealedLimits?.key === key) return succeed(this.sealedLimits.sealed);
    const sealed = await this.seal(limits, owner);
    if (sealed.ok) this.sealedLimits = { key, sealed: sealed.value };
    return sealed;
  }

  private async act(functionName: string, flowId: number): Promise<Result<null, FlowFailure>> {
    const receipt = await this.call<FlowFailure>(functionName, [BigInt(flowId)]);
    return receipt.ok ? succeed(null) : receipt;
  }

  private call<Failure extends string>(functionName: string, args: readonly unknown[]) {
    return this.transactions.send<Failure>({ address: this.deployment.hushPot, abi: hushPotAbi, functionName, args });
  }

  private async seal(amounts: readonly bigint[], sender: `0x${string}` | null): Promise<Result<Sealed, FlowFailure>> {
    const sdk = await this.zama.connect();
    if (!sdk.ok) return sdk;
    try {
      const userAddress = sender ?? sdk.value.signer?.walletAccount.getSnapshot()?.address;
      if (!userAddress) return fail("no-wallet");
      const { encryptedValues, inputProof } = await sdk.value.encrypt({
        values: amounts.map((value) => ({ value, type: "euint64" as const })),
        contractAddress: this.deployment.hushPot,
        userAddress,
      });
      return succeed({ handles: encryptedValues, proof: inputProof });
    } catch (error) {
      return fail(readWalletFailure(error));
    }
  }
}
