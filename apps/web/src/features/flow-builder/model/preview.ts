import { openFlow, settleRun, type FlowDraft, type StepResult } from "@hushpot/domain";

const UNKNOWN_WALLET = "0x";

export type Preview = { results: StepResult<bigint>[]; potLeft: bigint; reached: number };

export function previewDraft(draft: FlowDraft, now: number): Preview | null {
  const flow = openFlow(draft, { owner: UNKNOWN_WALLET, agent: draft.agent ?? UNKNOWN_WALLET, createdAt: now });
  const atTheirLimit = draft.steps.map((step) => ({ stepId: step.id, amount: step.limit, recipient: null }));
  const outcome = settleRun({ ...flow, id: 0, strategyKey: UNKNOWN_WALLET, approved: true }, atTheirLimit, now);
  return outcome.accepted ? { results: outcome.results, potLeft: outcome.pot, reached: 0 } : null;
}
