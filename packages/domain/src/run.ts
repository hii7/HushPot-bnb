import { isSameAddress, type Address } from "./address";
import { findRunBlock, type Flow, type RunBlock } from "./flow";
import { STEP_TRAITS, stepRecipient, type Step } from "./step";

export type StepProgress = "processing" | "settled";

export type StepResult = {
  stepId: string;
  requested: bigint;
  paid: bigint;
  progress: StepProgress;
};

export type Run = {
  id: number;
  flowId: number;
  startedAt: number;
  startedBy: "agent" | "owner";
  txHash: string;
  results: StepResult[];
};

export type StepInput = {
  stepId: string;
  amount: bigint;
  recipient: Address | null;
};

export type RunRejection = RunBlock | "wrong-recipient" | "missing-amount";

export type RunOutcome =
  | { accepted: true; results: StepResult[]; pot: bigint }
  | { accepted: false; reason: RunRejection };

function requestedAmount(step: Step, input: StepInput | undefined): bigint | null {
  return step.rule === "fixed" ? step.limit : (input?.amount ?? null);
}

function redirectsFunds(step: Step, input: StepInput | undefined): boolean {
  const expected = stepRecipient(step);
  if (!expected || !input?.recipient) return false;
  return !isSameAddress(expected, input.recipient);
}

export function settleRun(flow: Flow, inputs: readonly StepInput[], now: number): RunOutcome {
  const block = findRunBlock(flow, now);
  if (block) return { accepted: false, reason: block };

  const inputByStep = new Map(inputs.map((input) => [input.stepId, input]));
  if (flow.steps.some((step) => redirectsFunds(step, inputByStep.get(step.id)))) {
    return { accepted: false, reason: "wrong-recipient" };
  }

  let pot = flow.pot;
  const results: StepResult[] = [];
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
      progress: STEP_TRAITS[step.kind].settlement === "instant" ? "settled" : "processing",
    });
  }
  return { accepted: true, results, pot };
}
