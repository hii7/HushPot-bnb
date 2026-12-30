import { settleRun, type Run, type RunRejection, type StepInput } from "@hushpot/domain";
import type { Clock, FlowReader, FlowWriter, RunWriter } from "./ports";
import { fail, succeed, type Result } from "./result";

type Dependencies = {
  flows: FlowReader & FlowWriter;
  runs: RunWriter;
  clock: Clock;
};

export type RunFailure = RunRejection | "not-found";

export function makeRunFlow({ flows, runs, clock }: Dependencies) {
  return async (
    flowId: number,
    inputs: readonly StepInput[],
    startedBy: Run["startedBy"],
  ): Promise<Result<Run, RunFailure>> => {
    const flow = await flows.find(flowId);
    if (!flow) return fail("not-found");

    const startedAt = clock.now();
    const outcome = settleRun(flow, inputs, startedAt);
    if (!outcome.accepted) return fail(outcome.reason);

    const run = await runs.record({ flowId, startedAt, startedBy, results: outcome.results });
    await flows.update({ ...flow, pot: outcome.pot, approved: false, lastRunAt: startedAt });
    return succeed(run);
  };
}
