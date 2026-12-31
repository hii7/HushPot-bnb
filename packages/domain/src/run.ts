import { isSameAddress, type Address } from "./address";
import { findRunBlock, type OpenFlow, type RunBlock } from "./flow";
import { isRoute, stepRecipient, type SealedAmount, type Step } from "./step";

export type StepProgress = "queued" | "settling" | "claimable" | "refundable" | "settled";

export type StepResult<Amount = SealedAmount> = {
  stepId: string;
  requested: Amount;
  paid: Amount;
  progress: StepProgress;
};

export type Run = {
  id: number;
  flowId: number;
  startedAt: number;
  startedBy: "agent" | "owner";
  blockNumber: bigint;
  results: StepResult[];
};

export type StepInput = {
  stepId: string;
  amount: bigint;
  recipient: Address | null;
};

export type RunRejection = RunBlock | "wrong-recipient" | "missing-amount";

export type RunOutcome =
  | { accepted: true; results: StepResult<bigint>[]; pot: bigint }
  | { accepted: false; reason: RunRejection };

function requestedAmount(step: Step, input: StepInput | undefined): bigint | null {
  return step.rule === "fixed" ? step.limit : (input?.amount ?? null);
}

function redirectsFunds(step: Step, input: StepInput | undefined): boolean {
  const expected = stepRecipient(step);
  if (!expected || !input?.recipient) return false;
  return !isSameAddress(expected, input.recipient);
}

export function settleRun(flow: OpenFlow, inputs: readonly StepInput[], now: number): RunOutcome {
  const block = findRunBlock(flow, now);
  if (block) return { accepted: false, reason: block };

  const inputByStep = new Map(inputs.map((input) => [input.stepId, input]));
  if (flow.steps.some((step) => redirectsFunds(step, inputByStep.get(step.id)))) {
    return { accepted: false, reason: "wrong-recipient" };
  }

  let pot = flow.pot;
  const results: StepResult<bigint>[] = [];
  for (const step of flow.steps) {
    const requested = requestedAmount(step, inputByStep.get(step.id));
    if (requested === null) return { accepted: false, reason: "missing-amount" };
    const allowed = requested >= 0n && requested <= step.limit && requested <= pot;
    const paid = allowed ? requested : 0n;
    pot -= paid;
    results.push({
      stepId: step.id,
      requested,
      paid,
      progress: isRoute(step) ? "queued" : "settled",
    });
  }
  return { accepted: true, results, pot };
}

export function needsSettling(run: Run): boolean {
  return run.results.some((result) => result.progress !== "settled");
}
