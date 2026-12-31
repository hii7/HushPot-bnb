import { isAddress, maximumSpend, type Address, type FlowDraft, type Step } from "@hushpot/domain";

const TEST_RECIPIENTS: readonly Address[] = ["1", "2", "3", "4", "5"].map((digit): Address => `0x${digit.repeat(40)}`);
const TEST_LIMITS = [120_000_000n, 80_000_000n, 60_000_000n, 40_000_000n, 20_000_000n];

function fillStep(step: Step, index: number): Step {
  const limit = step.limit > 0n ? step.limit : (TEST_LIMITS[index] ?? 0n);
  if (step.kind !== "pay" && step.kind !== "bridge") return { ...step, limit };
  return { ...step, limit, recipient: isAddress(step.recipient) ? step.recipient : (TEST_RECIPIENTS[index] ?? step.recipient) };
}

export function fillWithTestData(draft: FlowDraft, agent: Address | null): FlowDraft {
  const steps = draft.steps.map(fillStep);
  return {
    ...draft,
    steps,
    name: draft.name.trim() || "Test flow",
    agent: draft.agent ?? agent,
    pot: draft.pot > 0n ? draft.pot : maximumSpend({ steps }),
  };
}
