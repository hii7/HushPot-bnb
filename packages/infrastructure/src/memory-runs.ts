import type { Clock, RunReader, RunWriter } from "@hushpot/application";
import type { Run } from "@hushpot/domain";
import type { Latency } from "./latency";
import type { MemoryDatabase } from "./memory-database";

const BATCH_SETTLEMENT_MS = 8_000;

function previewHash(flowId: number, runId: number): string {
  const seed = `${flowId}${runId}`.padStart(8, "7");
  return `0x${seed.repeat(8)}`;
}

export class MemoryRuns implements RunReader, RunWriter {
  constructor(
    private readonly database: MemoryDatabase,
    private readonly latency: Latency,
    private readonly clock: Clock,
  ) {}

  async listByFlow(flowId: number): Promise<Run[]> {
    await this.latency();
    return this.database
      .read()
      .runs.filter((run) => run.flowId === flowId)
      .map((run) => this.settle(run));
  }

  async find(flowId: number, runId: number): Promise<Run | null> {
    const runs = await this.listByFlow(flowId);
    return runs.find((run) => run.id === runId) ?? null;
  }

  async record(run: Omit<Run, "id" | "txHash">): Promise<Run> {
    await this.latency();
    const { runs } = this.database.read();
    const id = runs.filter((entry) => entry.flowId === run.flowId).length + 1;
    const recorded = { ...run, id, txHash: previewHash(run.flowId, id) };
    this.database.write({ runs: [recorded, ...runs] });
    return recorded;
  }

  private settle(run: Run): Run {
    if (this.clock.now() - run.startedAt < BATCH_SETTLEMENT_MS) return run;
    return { ...run, results: run.results.map((result) => ({ ...result, progress: "settled" })) };
  }
}
