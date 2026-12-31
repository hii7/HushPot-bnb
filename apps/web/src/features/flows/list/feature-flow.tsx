import Link from "next/link";
import { potShortfall, type Flow } from "@hushpot/domain";
import { ButtonLink } from "@/shared/ui/button";
import { StatusLabel } from "@/shared/ui/status-label";
import { FLOW_STATUS } from "../copy/flow-status";
import { summariseSteps } from "../copy/steps";
import { ApproveButton } from "../ui/approve-button";
import { NavyPanel } from "../ui/navy-panel";
import { PeopleStack, StepLogoStack } from "../ui/stacks";
import { TokenAmount } from "../ui/token-amount";
import { WalletLine } from "../ui/wallet-line";

export function FeatureFlow({ flow, revealed }: { flow: Flow; revealed: boolean }) {
  const copy = FLOW_STATUS["needs-approval"];
  const short = (potShortfall(flow) ?? 0n) > 0n;
  return (
    <NavyPanel className="group rounded-panel">
      <div className="grid gap-8 p-5 sm:p-8 lg:grid-cols-[minmax(0,1fr)_21rem] lg:gap-12 lg:p-10">
        <div className="flex min-w-0 flex-col items-start gap-5 pt-1">
          <StatusLabel tone={copy.tone}>{copy.label}</StatusLabel>
          <div className="grid gap-3">
            <h3 className="text-headline">
              <Link
                href={`/flows/${flow.id}`}
                className="decoration-white/50 decoration-2 underline-offset-8 group-hover:underline focus-visible:outline-white after:absolute after:inset-0"
              >
                {flow.name}
              </Link>
            </h3>
            <p className="text-white/90">{summariseSteps(flow.steps)}</p>
          </div>
          <div className="mt-auto flex items-center gap-4 lg:pt-10">
            <PeopleStack steps={flow.steps} size={44} />
            <span aria-hidden="true" className="h-8 w-px bg-white/30" />
            <StepLogoStack steps={flow.steps} size={44} />
          </div>
        </div>
        <div className="grid content-start gap-5 rounded-panel bg-paper p-5 text-ink shadow-float sm:p-6">
          <div className="grid gap-1.5">
            <span className="text-sm text-slate">Pot</span>
            <TokenAmount
              value={revealed ? flow.pot : null}
              seed={`pot-${flow.id}`}
              logoSize={30}
              className="text-xl"
            />
          </div>
          <div className="border-t border-line pt-5">
            <WalletLine address={flow.agent} title="Your agent is waiting" />
          </div>
          {short && (
            <p className="rounded-control bg-warn-soft px-3 py-2 text-sm text-warn">
              The pot may not cover every step.
            </p>
          )}
          <div className="grid gap-2.5">
            {short ? (
              <ButtonLink href={`/flows/${flow.id}`} className="relative w-full">
                Review and approve
              </ButtonLink>
            ) : (
              <ApproveButton flowId={flow.id} className="relative w-full" />
            )}
            <p className="text-center text-xs text-slate">One approval covers one run.</p>
          </div>
        </div>
      </div>
    </NavyPanel>
  );
}
