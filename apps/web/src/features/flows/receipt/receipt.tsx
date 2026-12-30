"use client";

import { useFlow } from "../hooks/use-flow";
import { useRuns } from "../hooks/use-runs";
import { MissingState } from "../ui/missing-state";
import { ReceiptContent } from "./receipt-content";
import { ReceiptSkeleton } from "./receipt-skeleton";

export function Receipt({ flowId, runId }: { flowId: number; runId: number }) {
  const flow = useFlow(flowId);
  const runs = useRuns(flowId);
  if (flow === undefined || runs === undefined) return <ReceiptSkeleton />;

  const run = runs.find((entry) => entry.id === runId);
  if (!flow || !run) {
    return (
      <MissingState
        title="We could not find this receipt"
        description="The run may not have happened yet, or the link may be incomplete. Every receipt is listed under its flow."
        href={flow ? `/flows/${flow.id}` : "/flows"}
        action={flow ? `Back to ${flow.name}` : "See your flows"}
      />
    );
  }
  return <ReceiptContent flow={flow} run={run} />;
}
