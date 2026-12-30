import { openFlow, settleRun, type Address, type FlowDraft, type StepResult } from "@hushpot/domain";

export type Preview = { results: StepResult[]; potLeft: bigint; reached: number };

export function previewDraft(draft: FlowDraft, owner: Address, now: number): Preview | null {
  const flow = openFlow(draft, { owner, agent: draft.agent ?? owner, createdAt: now });
  const atTheirLimit = draft.steps.map((step) => ({ stepId: step.id, amount: step.limit, recipient: null }));
  const outcome = settleRun({ ...flow, id: 0, approved: true }, atTheirLimit, now);
  return outcome.accepted ? { results: outcome.results, potLeft: outcome.pot, reached: 0 } : null;
}
