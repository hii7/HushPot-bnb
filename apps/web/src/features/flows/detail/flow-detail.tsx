"use client";

import { useFlowStore } from "@/shared/stores/flow-store";
import { ButtonLink } from "@/shared/ui/button";
import { useFlow } from "../hooks/use-flow";
import { MissingState } from "../ui/missing-state";
import { SealedState } from "../ui/sealed-state";
import { UnreachableState } from "../ui/unreachable-state";
import { FlowContent } from "./flow-content";
import { FlowDetailSkeleton } from "./flow-detail-skeleton";

export function FlowDetail({ flowId }: { flowId: number }) {
  const flow = useFlow(flowId);
  const sealed = useFlowStore((state) => state.sealed[flowId]);
  const loadFlow = useFlowStore((state) => state.loadFlow);
  const unreachable = useFlowStore((state) => state.unreachable);
  if (sealed) return <SealedState flow={sealed} />;
  if (flow === undefined && unreachable) return <UnreachableState onRetry={() => void loadFlow(flowId)} />;
  if (flow === undefined) return <FlowDetailSkeleton />;
  if (flow === null) {
    return (
      <MissingState
        title="We could not find this flow"
        description="The link may be incomplete. Your own flows are all in one list."
        action={
          <ButtonLink href="/flows" variant="secondary">
            See your flows
          </ButtonLink>
        }
      />
    );
  }
  return <FlowContent key={flow.id} flow={flow} />;
}
