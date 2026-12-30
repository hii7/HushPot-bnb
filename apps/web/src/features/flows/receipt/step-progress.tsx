import { CheckCircleIcon, CircleNotchIcon } from "@phosphor-icons/react";
import { STEP_TRAITS, type StepKind, type StepProgress as Progress, type StepTraits } from "@hushpot/domain";
import { StatusLabel } from "@/shared/ui/status-label";

const PENDING_COPY: Record<StepTraits["settlement"], string> = {
  instant: "Sending",
  batched: "Settling in a batch",
  external: "Crossing the bridge",
};

export function StepProgress({ kind, progress }: { kind: StepKind; progress: Progress }) {
  const settled = progress === "settled";
  return (
    <StatusLabel tone={settled ? "ok" : "seal"}>
      <span className="inline-flex items-center gap-1.5">
        {settled ? (
          <CheckCircleIcon size={14} weight="fill" aria-hidden="true" />
        ) : (
          <CircleNotchIcon size={14} aria-hidden="true" className="animate-spin" />
        )}
        {settled ? "Settled" : PENDING_COPY[STEP_TRAITS[kind].settlement]}
      </span>
    </StatusLabel>
  );
}
