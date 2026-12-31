import { nextRunAt, type Flow, type FlowStatus } from "@hushpot/domain";
import type { ComponentType } from "react";
import { formatDate } from "@/shared/lib/format-date";
import { Button, ButtonLink } from "@/shared/ui/button";
import { ApproveButton } from "../ui/approve-button";

type ActionProps = { flow: Flow; onRun: () => void };

function ApproveAction({ flow }: ActionProps) {
  return (
    <div data-tour="approve">
      <ApproveButton flowId={flow.id} />
    </div>
  );
}

function RunAction({ onRun }: ActionProps) {
  return (
    <Button data-tour="run" onClick={onRun}>
      Run now
    </Button>
  );
}

function NextRunDate({ flow }: ActionProps) {
  return (
    <p className="grid gap-0.5 sm:text-right">
      <span className="text-sm text-slate">Next run possible from</span>
      <span className="text-xl">{formatDate(nextRunAt(flow))}</span>
    </p>
  );
}

function ReplaceAction() {
  return (
    <ButtonLink href="/flows/new" variant="secondary">
      Compose a new flow
    </ButtonLink>
  );
}

const ACTIONS: Record<FlowStatus, ComponentType<ActionProps>> = {
  "needs-approval": ApproveAction,
  ready: RunAction,
  waiting: NextRunDate,
  expired: ReplaceAction,
  revoked: ReplaceAction,
};

export function PrimaryAction({ status, ...props }: ActionProps & { status: FlowStatus }) {
  const Action = ACTIONS[status];
  return <Action {...props} />;
}
