import { formatAmount, isRoute, STEP_TRAITS, type FlowDraft, type Step } from "@hushpot/domain";
import { useAgentNeedsFees } from "@/shared/lib/use-agent-fees";
import { previewDraft } from "../model/preview";
import { stepTarget, stepTitle } from "../model/step-catalog";

function describeAmount({ rule, limit }: Step): string {
  const amount = `${formatAmount(limit, "cUSDC")} cUSDC`;
  return rule === "fixed" ? `${amount}, fixed` : `up to ${amount}, agent enters it`;
}

function useWarnings(draft: FlowDraft): string[] {
  const agentNeedsFees = useAgentNeedsFees(draft.agent);
  const outcome = previewDraft(draft, 0);
  const uncovered = outcome?.results.some((result) => result.paid < result.requested) ?? false;
  return [
    ...(uncovered ? ["The pot does not cover every step at its limit. A step it cannot cover pays 0."] : []),
    ...(agentNeedsFees ? ["The agent wallet has no test BNB, so it cannot pay the network fee yet."] : []),
    ...(draft.steps.some(isRoute) ? ["Swap and Earn settle in a batch. Alone in a batch, your amount becomes public."] : []),
  ];
}

export function TransactionPreview({ draft }: { draft: FlowDraft }) {
  const warnings = useWarnings(draft);
  const outcome = previewDraft(draft, 0);
  return (
    <div className="grid content-start gap-4 rounded-control bg-mist p-4 font-mono text-xs leading-relaxed">
      <ul className="grid gap-2.5">
        {draft.steps.map((step, index) => (
          <li key={step.id}>
            {index + 1}. {STEP_TRAITS[step.kind].title} {stepTitle(step)}
            <span className="block pl-4 text-slate">{stepTarget(step)}</span>
            <span className="block pl-4 text-slate">{describeAmount(step)}</span>
          </li>
        ))}
      </ul>
      {outcome && <p>Left in the pot at every limit: {formatAmount(outcome.potLeft, "cUSDC")} cUSDC</p>}
      {warnings.length > 0 && (
        <div className="grid gap-1 text-warn">
          <p>Warnings:</p>
          <ul className="grid gap-1 pl-4">
            {warnings.map((warning) => (
              <li key={warning} className="list-disc">
                {warning}
              </li>
            ))}
          </ul>
        </div>
      )}
      <p className="text-slate">All steps go in one transaction. A step that pays 0 does not stop the others.</p>
    </div>
  );
}
