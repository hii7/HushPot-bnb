"use client";

import { flowStatus, type Flow } from "@hushpot/domain";
import { useEffect } from "react";
import { useReveal } from "@/shared/lib/use-reveal";
import { useFlowStore } from "@/shared/stores/flow-store";
import { FLOW_STATUS } from "../copy/flow-status";
import { useHeadingFocus } from "../hooks/use-heading-focus";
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
  const now = useFlowStore((state) => state.now);
  const loadFlows = useFlowStore((state) => state.loadFlows);
  const [revealed, setRevealed] = useReveal();
  const waiting = flows?.filter((flow) => flowStatus(flow, now) === "needs-approval") ?? [];
  const heading = useHeadingFocus(flows && `${waiting.length}`);

  useEffect(() => {
    void loadFlows();
  }, [loadFlows]);

  if (flows === null) return <FlowListSkeleton />;
  if (flows.length === 0) return <EmptyFlows />;

  const others = flows.filter((flow) => !waiting.includes(flow)).toSorted(byUrgency(now));

  return (
    <div className="grid gap-5">
      <SummaryBand flows={flows} now={now} revealed={revealed} onReveal={setRevealed} />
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
