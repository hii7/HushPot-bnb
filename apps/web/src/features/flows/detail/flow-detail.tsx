"use client";

import { useFlowStore } from "@/shared/stores/flow-store";
import { useFlow } from "../hooks/use-flow";
import { MissingState } from "../ui/missing-state";
import { UnreachableState } from "../ui/unreachable-state";
import { FlowContent } from "./flow-content";
import { FlowDetailSkeleton } from "./flow-detail-skeleton";

export function FlowDetail({ flowId }: { flowId: number }) {
  const flow = useFlow(flowId);
  const loadFlow = useFlowStore((state) => state.loadFlow);
  const unreachable = useFlowStore((state) => state.unreachable);
  if (flow === undefined && unreachable) return <UnreachableState onRetry={() => void loadFlow(flowId)} />;
  if (flow === undefined) return <FlowDetailSkeleton />;
  if (flow === null) {
    return (
      <MissingState
        title="We could not find this flow"
        description="It may belong to another wallet, or the link may be incomplete. Your own flows are all in one list."
        href="/flows"
        action="See your flows"
      />
    );
  }
  return <FlowContent key={flow.id} flow={flow} />;
}
