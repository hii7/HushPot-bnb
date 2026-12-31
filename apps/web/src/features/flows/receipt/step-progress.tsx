import { CheckCircleIcon, CircleNotchIcon } from "@phosphor-icons/react";
import type { StepProgress as Progress } from "@hushpot/domain";
import { StatusLabel } from "@/shared/ui/status-label";

export const PROGRESS_COPY: Record<Progress, string> = {
  queued: "Waiting in a batch",
  settling: "Batch is settling",
  claimable: "Ready to collect",
  refundable: "Ready to refund",
  settled: "Settled",
};

export function StepProgress({ progress }: { progress: Progress }) {
  const settled = progress === "settled";
  return (
    <StatusLabel tone={settled ? "ok" : "seal"}>
      <span className="inline-flex items-center gap-1.5">
        {settled ? (
          <CheckCircleIcon size={14} weight="fill" aria-hidden="true" />
        ) : (
          <CircleNotchIcon size={14} aria-hidden="true" />
        )}
        {PROGRESS_COPY[progress]}
      </span>
    </StatusLabel>
  );
}
