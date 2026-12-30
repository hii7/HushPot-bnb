"use client";

import type { FlowFailure, FundFailure, PublishFailure, Result, RunFailure } from "@hushpot/application";
import type { Flow, FlowDraft, Run, StepInput } from "@hushpot/domain";
import { create } from "zustand";
import { getContainer } from "@/composition/container";
import { inOrder } from "./action-queue";
import { useWalletStore } from "./wallet-store";

type FlowState = {
  flows: Flow[] | null;
  runs: Record<number, Run[]>;
  now: number;
  loadFlows: () => Promise<void>;
  loadRuns: (flowId: number) => Promise<void>;
  publish: (draft: FlowDraft) => Promise<Result<Flow, PublishFailure>>;
  fund: (flowId: number, amount: bigint) => Promise<Result<Flow, FundFailure>>;
  withdraw: (flowId: number) => Promise<Result<Flow, "not-found">>;
  approve: (flowId: number) => Promise<Result<Flow, FlowFailure>>;
  revoke: (flowId: number) => Promise<Result<Flow, "not-found">>;
  run: (flowId: number, inputs: readonly StepInput[], startedBy: Run["startedBy"]) => Promise<Result<Run, RunFailure>>;
};

export const useFlowStore = create<FlowState>()((set, get) => {
  async function refresh() {
    await Promise.all([get().loadFlows(), useWalletStore.getState().loadBalances()]);
  }

  function perform<Outcome extends Result<unknown, string>>(action: () => Promise<Outcome>): Promise<Outcome> {
    return inOrder(async () => {
      const outcome = await action();
      if (outcome.ok) await refresh();
      return outcome;
    });
  }

  return {
    flows: null,
    runs: {},
    now: 0,
    loadFlows: async () => {
      const { flows, clock } = getContainer();
      const list = await flows.list(useWalletStore.getState().account);
      set({ flows: list, now: clock.now() });
    },
    loadRuns: async (flowId) => {
      const { runs, clock } = getContainer();
      const list = await runs.listByFlow(flowId);
      set((state) => ({ runs: { ...state.runs, [flowId]: list }, now: clock.now() }));
    },
    publish: (draft) => perform(() => getContainer().publishFlow(useWalletStore.getState().account, draft)),
    fund: (flowId, amount) => perform(() => getContainer().fundFlow(flowId, amount)),
    withdraw: (flowId) => perform(() => getContainer().withdrawPot(flowId)),
    approve: (flowId) => perform(() => getContainer().approveNextRun(flowId)),
    revoke: (flowId) => perform(() => getContainer().revokeFlow(flowId)),
    run: async (flowId, inputs, startedBy) => {
      const outcome = await perform(() => getContainer().runFlow(flowId, inputs, startedBy));
      if (outcome.ok) await get().loadRuns(flowId);
      return outcome;
    },
  };
});
