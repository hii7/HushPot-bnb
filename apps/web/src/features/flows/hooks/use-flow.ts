"use client";

import type { Flow } from "@hushpot/domain";
import { useEffect } from "react";
import { useFlowStore } from "@/shared/stores/flow-store";

export function useFlow(flowId: number): Flow | null | undefined {
  const loadFlows = useFlowStore((state) => state.loadFlows);

  useEffect(() => {
    void loadFlows();
  }, [loadFlows]);

  return useFlowStore((state) =>
    state.flows === null ? undefined : (state.flows.find((flow) => flow.id === flowId) ?? null),
  );
}
