import { findRunBlock, type Flow, type StepInput } from "@hushpot/domain";
import type { Clock, FlowWriter, RunFailure } from "./ports";
import { fail, type Result } from "./result";

export function makeRunFlow({ flows, clock }: { flows: FlowWriter; clock: Clock }) {
  return async (flow: Flow, inputs: readonly StepInput[]): Promise<Result<number, RunFailure>> => {
    const block = findRunBlock(flow, clock.now());
    if (block) return fail(block);
    return flows.run(flow, inputs);
  };
}
