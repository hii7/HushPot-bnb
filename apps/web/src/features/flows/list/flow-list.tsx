"use client";

import { flowStatus, type Flow } from "@hushpot/domain";
import { useCallback, useEffect } from "react";
import { useReveal } from "@/shared/lib/use-reveal";
import { useFlowStore } from "@/shared/stores/flow-store";
import { useOwnSealed } from "@/shared/stores/use-own-sealed";
import { useWalletStore } from "@/shared/stores/wallet-store";
import { SealedStrategies } from "@/shared/wallet/sealed-strategies";
import { FLOW_STATUS } from "../copy/flow-status";
import { useHeadingFocus } from "../hooks/use-heading-focus";
import { UnreachableState } from "../ui/unreachable-state";
import { EmptyFlows } from "./empty-flows";
import { FeatureFlow } from "./feature-flow";
import { FlowListSkeleton } from "./flow-list-skeleton";
import { FlowTable } from "./flow-table";
import { SummaryBand } from "./summary-band";

function byUrgency(now: number) {
  return (a: Flow, b: Flow) => FLOW_STATUS[flowStatus(a, now)].rank - FLOW_STATUS[flowStatus(b, now)].rank;
}

export function FlowList() {
  const flows = useFlowStore((state) => state.flows);
  const sealed = useOwnSealed();
  const now = useFlowStore((state) => state.now);
  const loadFlows = useFlowStore((state) => state.loadFlows);
  const unreachable = useFlowStore((state) => state.unreachable);
  const openFlows = useFlowStore((state) => state.openFlows);
  const openBalance = useWalletStore((state) => state.openBalance);
  const openAll = useCallback(async () => {
    const ids = useFlowStore.getState().flows?.map((flow) => flow.id) ?? [];
    return (await openBalance()) && openFlows(ids);
  }, [openBalance, openFlows]);
  const { revealed, opening, reveal } = useReveal(openAll);
  const waiting = flows?.filter((flow) => flowStatus(flow, now) === "needs-approval") ?? [];
  const heading = useHeadingFocus(flows && `${waiting.length}`);

  useEffect(() => {
    void loadFlows();
  }, [loadFlows]);

  if (flows === null && unreachable) return <UnreachableState onRetry={() => void loadFlows()} />;
  if (flows === null) return <FlowListSkeleton />;
  if (flows.length === 0) return sealed.length > 0 ? <SealedStrategies flowIds={sealed} /> : <EmptyFlows />;

  const others = flows.filter((flow) => !waiting.includes(flow)).toSorted(byUrgency(now));

  return (
    <div className="grid gap-5">
      {sealed.length > 0 && <SealedStrategies flowIds={sealed} />}
      <SummaryBand flows={flows} now={now} revealed={revealed} opening={opening} onReveal={(next) => void reveal(next)} />
      {waiting.length > 0 && (
        <section aria-label="Waiting for your approval" className="grid gap-5">
          {waiting.map((flow) => (
            <FeatureFlow key={flow.id} flow={flow} revealed={revealed} />
          ))}
        </section>
      )}
      {others.length > 0 && <FlowTable flows={others} now={now} revealed={revealed} headingRef={heading} />}
    </div>
  );
}
