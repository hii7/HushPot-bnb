import type { Flow, FlowStatus } from "@hushpot/domain";
import type { Ref } from "react";
import { StatusLabel } from "@/shared/ui/status-label";
import { FLOW_STATUS } from "../copy/flow-status";
import { BackLink } from "../ui/back-link";
import { NetworkChips } from "../ui/network-chips";
import { StepLogoStack } from "../ui/stacks";
import { PrimaryAction } from "./primary-action";

type FlowHeaderProps = { flow: Flow; status: FlowStatus; isOwner: boolean; headingRef: Ref<HTMLHeadingElement>; onRun: () => void };

export function FlowHeader({ flow, status, isOwner, headingRef, onRun }: FlowHeaderProps) {
  const copy = FLOW_STATUS[status];
  return (
    <header className="grid gap-6 pt-6 pb-8">
      <BackLink href="/flows">Flows</BackLink>
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-6">
        <div className="grid min-w-0 gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <StepLogoStack steps={flow.steps} size={52} />
            <NetworkChips steps={flow.steps} />
          </div>
          <h1 ref={headingRef} tabIndex={-1} className="text-headline outline-none">
            {flow.name}
          </h1>
          <p className="flex flex-wrap items-center gap-x-3 gap-y-2 text-slate">
            <span className="inline-flex rounded-full ring-1 ring-line">
              <StatusLabel tone={copy.tone}>{copy.label}</StatusLabel>
            </span>
            {isOwner ? copy.explanation : "You are the accountant of this flow. You can read its steps and open its payments."}
          </p>
        </div>
        {isOwner && <PrimaryAction status={status} flow={flow} onRun={onRun} />}
      </div>
    </header>
  );
}
