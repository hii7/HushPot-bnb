import { ArrowRightIcon } from "@phosphor-icons/react";
import clsx from "clsx";
import Link from "next/link";
import { flowStatus, type Flow } from "@hushpot/domain";
import { StatusLabel } from "@/shared/ui/status-label";
import { FLOW_STATUS } from "../copy/flow-status";
import { summariseSteps } from "../copy/steps";
import { LabelledCell } from "../ui/labelled-cell";
import { PeopleStack, StepLogoStack } from "../ui/stacks";
import { TokenAmount } from "../ui/token-amount";
import { LIST_GRID } from "./list-grid";

export function FlowRow({ flow, now, revealed }: { flow: Flow; now: number; revealed: boolean }) {
  const copy = FLOW_STATUS[flowStatus(flow, now)];
  return (
    <li
      className={clsx(
        LIST_GRID,
        "group relative border-t border-line px-5 py-5 transition-colors hover:bg-mist/70 sm:px-7",
        flow.revoked && "text-faint",
      )}
    >
      <StepLogoStack steps={flow.steps} size={40} className={clsx(flow.revoked && "opacity-60 grayscale")} />
      <div className="grid min-w-0 gap-1">
        <h3 className="text-lg">
          <Link
            href={`/flows/${flow.id}`}
            className="decoration-line-strong decoration-1 underline-offset-4 group-hover:underline after:absolute after:inset-0"
          >
            {flow.name}
          </Link>
        </h3>
        <p className={clsx("flex flex-wrap items-center gap-2 text-sm", !flow.revoked && "text-slate")}>
          <PeopleStack
            steps={flow.steps}
            size={22}
            className={clsx("empty:hidden", flow.revoked && "opacity-60 grayscale")}
          />
          {summariseSteps(flow.steps)}
        </p>
      </div>
      <div>
        <StatusLabel tone={copy.tone}>{copy.label}</StatusLabel>
      </div>
      <LabelledCell label="Next run">
        <span className="text-sm">{copy.nextRun(flow)}</span>
      </LabelledCell>
      <LabelledCell label="Pot" className="lg:justify-end">
        <TokenAmount value={revealed ? flow.pot : null} seed={`pot-${flow.id}`} />
      </LabelledCell>
      <ArrowRightIcon
        size={18}
        aria-hidden="true"
        className="hidden text-faint transition-transform duration-200 ease-settle group-hover:translate-x-1 group-hover:text-ink lg:block"
      />
    </li>
  );
}
