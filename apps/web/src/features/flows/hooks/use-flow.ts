"use client";

import type { Flow } from "@hushpot/domain";
import { useEffect } from "react";
import { useFlowStore } from "@/shared/stores/flow-store";
import { useWalletStore } from "@/shared/stores/wallet-store";

export function useFlow(flowId: number): Flow | null | undefined {
  const account = useWalletStore((state) => state.account);
  const loadFlow = useFlowStore((state) => state.loadFlow);

  useEffect(() => {
    void loadFlow(flowId);
  }, [loadFlow, flowId, account]);

  return useFlowStore((state) => state.found[flowId]);
}
