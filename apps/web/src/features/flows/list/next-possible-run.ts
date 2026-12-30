import { flowStatus, hasEnded, nextRunAt, type Flow, type FlowStatus } from "@hushpot/domain";

const READINESS: Record<FlowStatus, number> = {
  ready: 0,
  "needs-approval": 1,
  waiting: 2,
  expired: 3,
  revoked: 3,
};

export function listActiveFlows(flows: readonly Flow[], now: number): Flow[] {
  return flows.filter((flow) => !hasEnded(flowStatus(flow, now)));
}

export function findNextPossibleRun(flows: readonly Flow[], now: number): Flow | undefined {
  return listActiveFlows(flows, now).toSorted(
    (a, b) => READINESS[flowStatus(a, now)] - READINESS[flowStatus(b, now)] || nextRunAt(a) - nextRunAt(b),
  )[0];
}
