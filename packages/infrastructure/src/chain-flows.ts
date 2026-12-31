import type { AmountOpener, FlowNameBook, FlowReader, Result, RunReader, WalletFailure } from "@hushpot/application";
import { succeed } from "@hushpot/application";
import type { Address, Flow, Run, StepProgress, StepResult } from "@hushpot/domain";
import { parseEventLogs, type Hex, type PublicClient } from "viem";
import { flowBatcherAbi } from "./abi/flow-batcher";
import { hushPotAbi } from "./abi/hush-pot";
import type { Deployment } from "./deployments";
import { readFlow, stepTarget, type StoredFlow, type StoredStep } from "./flow-mapper";
import type { SealedValue, ZamaClient } from "./zama-client";

const NO_OWNER = "0x0000000000000000000000000000000000000000";
const BATCH_PROGRESS: readonly StepProgress[] = ["queued", "settling", "claimable", "refundable"];

type StoredRun = {
  startedAt: number;
  blockNumber: bigint;
  byAgent: boolean;
  requested: readonly Hex[];
  paid: readonly Hex[];
  batches: readonly bigint[];
};

export class ChainFlows implements FlowReader, RunReader, AmountOpener {
  constructor(
    private readonly deployment: Deployment,
    private readonly reader: PublicClient,
    private readonly names: FlowNameBook,
    private readonly zama: Pick<ZamaClient, "open">,
  ) {}

  async list(owner: Address): Promise<Flow[]> {
    const ids = await this.read("flowsOwnedBy", [owner]);
    const flows = await Promise.all(ids.map((id) => this.find(Number(id))));
    return flows.filter((flow) => flow !== null).toReversed();
  }

  async find(id: number): Promise<Flow | null> {
    const [flow, steps] = await this.stored(id);
    if (flow.owner === NO_OWNER) return null;
    return readFlow(id, flow, steps, this.names.read(id), this.deployment);
  }

  async listByFlow(flow: Flow): Promise<Run[]> {
    const [{ runCount }] = await this.stored(flow.id);
    const ids = Array.from({ length: runCount }, (_, index) => runCount - index);
    return Promise.all(ids.map((id) => this.readRun(flow, id)));
  }

  async findTransaction({ flowId, id, blockNumber }: Run): Promise<string | null> {
    const logs = await this.reader.getLogs({
      address: this.deployment.hushPot,
      fromBlock: blockNumber,
      toBlock: blockNumber,
    });
    const [started] = parseEventLogs({
      abi: hushPotAbi,
      eventName: "FlowRun",
      logs,
      args: { flowId: BigInt(flowId), runId: BigInt(id) },
    });
    return started?.transactionHash ?? null;
  }

  async openFlow(flow: Flow): Promise<Result<Flow, WalletFailure>> {
    const [stored, steps] = await this.stored(flow.id);
    const opened = await this.zama.open([stored.pot, ...steps.map((step) => step.limit)].map(this.fromHushPot));
    if (!opened.ok) return opened;
    return succeed({
      ...flow,
      pot: opened.value.get(stored.pot) ?? null,
      steps: flow.steps.map((step, index) => ({ ...step, limit: opened.value.get(steps[index]?.limit ?? "0x") ?? null })),
    });
  }

  async openRuns(flow: Flow, runs: readonly Run[]): Promise<Result<Run[], WalletFailure>> {
    const stored = await Promise.all(runs.map((run) => this.storedRun(flow.id, run.id)));
    const opened = await this.zama.open(stored.flatMap((run) => [...run.requested, ...run.paid]).map(this.fromHushPot));
    if (!opened.ok) return opened;
    const amount = (handle: Hex | undefined) => (handle && opened.value.get(handle)) ?? null;
    return succeed(
      runs.map((run, index) => ({
        ...run,
        results: run.results.map((result, step) => ({
          ...result,
          requested: amount(stored[index]?.requested[step]),
          paid: amount(stored[index]?.paid[step]),
        })),
      })),
    );
  }

  private readonly fromHushPot = (handle: Hex): SealedValue => ({ handle, contract: this.deployment.hushPot });

  private async readRun(flow: Flow, id: number): Promise<Run> {
    const stored = await this.storedRun(flow.id, id);
    const results = await Promise.all(
      flow.steps.map(async (step, index): Promise<StepResult> => {
        const batchId = stored.batches[index] ?? 0n;
        const progress = batchId === 0n ? "settled" : await this.batchProgress(stepTarget(step, this.deployment), batchId, flow.owner);
        return { stepId: step.id, requested: null, paid: null, progress };
      }),
    );
    return {
      id,
      flowId: flow.id,
      startedAt: stored.startedAt * 1_000,
      startedBy: stored.byAgent ? "agent" : "owner",
      blockNumber: stored.blockNumber,
      results,
    };
  }

  private async batchProgress(address: Address, batchId: bigint, owner: Address): Promise<StepProgress> {
    const batcher = { address, abi: flowBatcherAbi } as const;
    const [state, closed] = await Promise.all([
      this.reader.readContract({ ...batcher, functionName: "batchState", args: [batchId] }),
      this.reader.readContract({ ...batcher, functionName: "closed", args: [batchId, owner] }),
    ]);
    return closed ? "settled" : (BATCH_PROGRESS[state] ?? "queued");
  }

  private async stored(id: number): Promise<[StoredFlow, readonly StoredStep[]]> {
    return Promise.all([this.read("getFlow", [BigInt(id)]), this.read("getSteps", [BigInt(id)])]);
  }

  private storedRun(flowId: number, runId: number): Promise<StoredRun> {
    return this.read("getRun", [BigInt(flowId), BigInt(runId)]);
  }

  private read<Name extends "flowsOwnedBy" | "getFlow" | "getSteps" | "getRun">(functionName: Name, args: readonly unknown[]) {
    return this.reader.readContract({
      address: this.deployment.hushPot,
      abi: hushPotAbi,
      functionName,
      args: args as never,
    }) as Promise<
      { flowsOwnedBy: readonly bigint[]; getFlow: StoredFlow; getSteps: readonly StoredStep[]; getRun: StoredRun }[Name]
    >;
  }
}
