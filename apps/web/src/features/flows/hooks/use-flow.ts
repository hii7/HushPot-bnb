"use client";

import type { Flow } from "@hushpot/domain";
import { useEffect } from "react";
import { useFlowStore } from "@/shared/stores/flow-store";

export function useFlow(flowId: number): Flow | null | undefined {
  const loadFlow = useFlowStore((state) => state.loadFlow);

  useEffect(() => {
    void loadFlow(flowId);
  }, [loadFlow, flowId]);

  return useFlowStore((state) => state.found[flowId]);
}
