import { nextRunAt, type Flow, type FlowStatus } from "@hushpot/domain";
import { formatDate } from "@/shared/lib/format-date";
import type { StatusTone } from "@/shared/ui/status-label";

type FlowStatusCopy = {
  label: string;
  tone: StatusTone;
  rank: number;
  explanation: string;
  nextRun: (flow: Flow) => string;
};

export const FLOW_STATUS: Record<FlowStatus, FlowStatusCopy> = {
  "needs-approval": {
    label: "Needs approval",
    tone: "warn",
    rank: 0,
    explanation: "Your agent is waiting for you. One approval covers one run.",
    nextRun: () => "After you approve",
  },
  ready: {
    label: "Ready to run",
    tone: "ok",
    rank: 1,
    explanation: "You approved the next run. Your agent can start it, or you can.",
    nextRun: () => "Now",
  },
  waiting: {
    label: "Waiting",
    tone: "neutral",
    rank: 2,
    explanation: "This flow already ran in this period.",
    nextRun: (flow) => formatDate(nextRunAt(flow)),
  },
  expired: {
    label: "Ended",
    tone: "neutral",
    rank: 3,
    explanation: "This flow has passed its end date. You can still withdraw the pot.",
    nextRun: () => "None",
  },
  revoked: {
    label: "Revoked",
    tone: "neutral",
    rank: 4,
    explanation: "You revoked this flow. You can still withdraw the pot.",
    nextRun: () => "None",
  },
};
