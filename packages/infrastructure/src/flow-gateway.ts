import {
  fail,
  succeed,
  type FlowFailure,
  type FlowWriter,
  type FundFailure,
  type NewFlow,
  type PublishedFlow,
  type PublishStage,
  type Result,
  type RunFailure,
} from "@hushpot/application";
import { stepRecipient, type Address, type Flow, type Run, type SealedStep, type StepInput } from "@hushpot/domain";
import { encodeAbiParameters, parseEventLogs, type Hex, type Log, type PublicClient } from "viem";
import { confidentialWrapperAbi } from "./abi/confidential-wrapper";
import { flowBatcherAbi } from "./abi/flow-batcher";
import { hushPotAbi } from "./abi/hush-pot";
import { readContractFailure, readWalletFailure } from "./contract-failure";
import type { Deployment } from "./deployments";
import { daysToSeconds, PAY_ACTION, ROUTE_ACTION, RULES, stepTarget, toSeconds } from "./flow-mapper";
import type { ContractCall, Transactions } from "./transactions";
import type { ZamaClient } from "./zama-client";

const NO_ADDRESS = "0x0000000000000000000000000000000000000000";

type Sealed = { handles: readonly Hex[]; proof: Hex };

function fundingNote(flowId: number): Hex {
  return encodeAbiParameters([{ type: "uint256" }], [BigInt(flowId)]);
}

function readCreatedId(logs: Log[]): number | null {
  const [created] = parseEventLogs({ abi: hushPotAbi, eventName: "FlowCreated", logs });
  return created ? Number(created.args.flowId) : null;
}

export class FlowGateway implements FlowWriter {
  private readonly sealedAmounts = new Map<Address, { key: string; sealed: Promise<Result<Sealed, FlowFailure>> }>();

  constructor(
    private readonly deployment: Deployment,
    private readonly reader: PublicClient,
    private readonly zama: ZamaClient,
    private readonly transactions: Transactions,
  ) {}

  async rehearse(flow: NewFlow): Promise<Result<bigint, FlowFailure>> {
    const args = await this.describe(flow);
    if (!args.ok) return args;
    void this.sealPot(flow);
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

  async publish(
    flow: NewFlow,
    approveFirstRun: boolean,
    onStage: (stage: PublishStage) => void,
  ): Promise<Result<PublishedFlow, FundFailure>> {
    onStage("encrypting");
    const args = await this.describe(flow);
    if (!args.ok) return args;
    const pot = await this.sealPot(flow);
    if (!pot.ok) return pot;
    const covered = await this.canCover(flow);
    if (!covered.ok) return covered;

    this.sealedAmounts.clear();
    onStage("confirming-once");
    const together = await this.publishTogether(args.value, pot.value, approveFirstRun);
    if (together.ok || together.error !== "separately") return together as Result<PublishedFlow, FundFailure>;

    onStage("creating");
    const receipt = await this.call<FlowFailure>("createFlow", args.value);
    if (!receipt.ok) return receipt;
    const flowId = readCreatedId(receipt.value.logs);
    if (flowId === null) return fail("unavailable");
    onStage("funding");
    const funded = await this.transactions.send<FundFailure>(this.fundCall(flowId, pot.value));
    if (funded.ok && approveFirstRun) {
      onStage("approving");
      await this.approve(flowId);
    }
    return succeed({ flowId, funding: funded.ok ? succeed(null) : funded });
  }

  async fund(flowId: number, amount: bigint): Promise<Result<null, FundFailure>> {
    const sdk = await this.zama.connect();
    if (!sdk.ok) return sdk;
    try {
      const token = sdk.value.createToken(this.deployment.privateUsdc);
      const { receipt } = await token.confidentialTransferAndCall(this.deployment.hushPot, amount, fundingNote(flowId));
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

    const sealed = amounts.length > 0 ? await this.seal(amounts as bigint[], null, this.deployment.hushPot) : succeed<Sealed>({ handles: [], proof: "0x" });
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

  private sealLimits({ owner, steps }: NewFlow): Promise<Result<Sealed, FlowFailure>> {
    return this.sealOnce(steps.map((step) => step.limit), owner, this.deployment.hushPot);
  }

  private sealPot({ owner, pot }: NewFlow): Promise<Result<Sealed, FlowFailure>> {
    return this.sealOnce([pot], owner, this.deployment.privateUsdc);
  }

  private async sealOnce(amounts: readonly bigint[], owner: Address, contract: Address): Promise<Result<Sealed, FlowFailure>> {
    const key = [owner, ...amounts].join();
    const known = this.sealedAmounts.get(contract);
    if (known?.key === key) return known.sealed;
    const sealed = this.seal(amounts, owner, contract);
    this.sealedAmounts.set(contract, { key, sealed });
    const outcome = await sealed;
    if (!outcome.ok && this.sealedAmounts.get(contract)?.sealed === sealed) this.sealedAmounts.delete(contract);
    return outcome;
  }

  private async canCover({ owner, pot }: NewFlow): Promise<Result<null, FundFailure>> {
    const contract = this.deployment.privateUsdc;
    const handle = await this.reader.readContract({
      address: contract,
      abi: confidentialWrapperAbi,
      functionName: "confidentialBalanceOf",
      args: [owner],
    });
    const balance = await this.zama.open([{ handle, contract }]);
    if (!balance.ok) return balance;
    return (balance.value.get(handle) ?? 0n) < pot ? fail("insufficient-balance") : succeed(null);
  }

  private fundCall(flowId: number, { handles, proof }: Sealed): ContractCall {
    return {
      address: this.deployment.privateUsdc,
      abi: confidentialWrapperAbi,
      functionName: "confidentialTransferAndCall",
      args: [this.deployment.hushPot, handles[0], proof, fundingNote(flowId)],
    };
  }

  private async publishTogether(
    args: readonly unknown[],
    pot: Sealed,
    approveFirstRun: boolean,
  ): Promise<Result<PublishedFlow, FundFailure | "separately">> {
    const hushPot = { address: this.deployment.hushPot, abi: hushPotAbi } as const;
    const nextId = Number(await this.reader.readContract({ ...hushPot, functionName: "flowCount" })) + 1;
    const calls: ContractCall[] = [
      { ...hushPot, functionName: "createFlow", args },
      this.fundCall(nextId, pot),
      ...(approveFirstRun ? [{ ...hushPot, functionName: "approveNext", args: [BigInt(nextId)] }] : []),
    ];
    const logs = await this.transactions.sendTogether<FundFailure>(calls);
    if (!logs.ok) return logs;
    const flowId = readCreatedId(logs.value);
    return flowId === null ? fail("unavailable") : succeed({ flowId, funding: succeed(null) });
  }

  private async act(functionName: string, flowId: number): Promise<Result<null, FlowFailure>> {
    const receipt = await this.call<FlowFailure>(functionName, [BigInt(flowId)]);
    return receipt.ok ? succeed(null) : receipt;
  }

  private call<Failure extends string>(functionName: string, args: readonly unknown[]) {
    return this.transactions.send<Failure>({ address: this.deployment.hushPot, abi: hushPotAbi, functionName, args });
  }

  private async seal(
    amounts: readonly bigint[],
    sender: Address | null,
    contractAddress: Address,
  ): Promise<Result<Sealed, FlowFailure>> {
    const sdk = await this.zama.connect();
    if (!sdk.ok) return sdk;
    try {
      const userAddress = sender ?? sdk.value.signer?.walletAccount.getSnapshot()?.address;
      if (!userAddress) return fail("no-wallet");
      const { encryptedValues, inputProof } = await sdk.value.encrypt({
        values: amounts.map((value) => ({ value, type: "euint64" as const })),
        contractAddress,
        userAddress,
      });
      return succeed({ handles: encryptedValues, proof: inputProof });
    } catch (error) {
      return fail(readWalletFailure(error));
    }
  }
}
