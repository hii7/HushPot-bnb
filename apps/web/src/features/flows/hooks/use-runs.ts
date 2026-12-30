"use client";

import type { Run } from "@hushpot/domain";
import { useEffect } from "react";
import { useFlowStore } from "@/shared/stores/flow-store";

const SETTLEMENT_REFRESH_MS = 2000;

export function useRuns(flowId: number): Run[] | undefined {
  const loadRuns = useFlowStore((state) => state.loadRuns);

  useEffect(() => {
    void loadRuns(flowId);
  }, [loadRuns, flowId]);

  return useFlowStore((state) => state.runs[flowId]);
}

export function useSettlementRefresh(run: Run) {
  const loadRuns = useFlowStore((state) => state.loadRuns);
  const settling = run.results.some((result) => result.progress === "processing");

  useEffect(() => {
    if (!settling) return;
    const timer = setInterval(() => void loadRuns(run.flowId), SETTLEMENT_REFRESH_MS);
    return () => clearInterval(timer);
  }, [loadRuns, run.flowId, settling]);
}
