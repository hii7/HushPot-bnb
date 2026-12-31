"use client";

import type { Run } from "@hushpot/domain";
import { useEffect } from "react";
import { transactionKey, useFlowStore } from "@/shared/stores/flow-store";

export function useRuns(flowId: number): Run[] | undefined {
  const loadRuns = useFlowStore((state) => state.loadRuns);

  useEffect(() => {
    void loadRuns(flowId);
  }, [loadRuns, flowId]);

  return useFlowStore((state) => state.runs[flowId]);
}

export function useTransaction(run: Run): string | null | undefined {
  const loadTransaction = useFlowStore((state) => state.loadTransaction);

  useEffect(() => {
    void loadTransaction(run);
  }, [loadTransaction, run]);

  return useFlowStore((state) => state.transactions[transactionKey(run)]);
}
