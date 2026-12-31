"use client";

import type {
  FlowFailure,
  FundFailure,
  PublishedFlow,
  PublishFailure,
  PublishStage,
  Result,
  RunFailure,
} from "@hushpot/application";
import { isOpen, type Flow, type FlowDraft, type Run, type StepInput } from "@hushpot/domain";
import { create } from "zustand";
import { getContainer } from "@/composition/container";
import { inOrder } from "./action-queue";
import { reportFailure, useWalletStore } from "./wallet-store";

type FlowState = {
  flows: Flow[] | null;
  found: Record<number, Flow | null>;
  runs: Record<number, Run[]>;
  transactions: Record<string, string | null>;
  now: number;
  unreachable: boolean;
  loadFlows: () => Promise<void>;
  loadFlow: (flowId: number) => Promise<void>;
  loadRuns: (flowId: number) => Promise<void>;
  loadTransaction: (run: Run) => Promise<void>;
  openFlows: (flowIds: readonly number[]) => Promise<boolean>;
  openRuns: (flowId: number) => Promise<boolean>;
  rehearse: (draft: FlowDraft) => Promise<Result<bigint, PublishFailure>>;
  publish: (
    draft: FlowDraft,
    approveFirstRun: boolean,
    onStage: (stage: PublishStage) => void,
  ) => Promise<Result<PublishedFlow, PublishFailure>>;
  fund: (flowId: number, amount: bigint) => Promise<Result<null, FundFailure>>;
  withdraw: (flowId: number) => Promise<Result<null, FlowFailure>>;
  approve: (flowId: number) => Promise<Result<null, FlowFailure>>;
  revoke: (flowId: number) => Promise<Result<null, FlowFailure>>;
  run: (flow: Flow, inputs: readonly StepInput[]) => Promise<Result<number, RunFailure>>;
  settle: (flow: Flow, run: Run) => Promise<Result<null, FlowFailure>>;
};

export function transactionKey({ flowId, id }: Pick<Run, "flowId" | "id">): string {
  return `${flowId}/${id}`;
}

function replace(flows: Flow[] | null, next: Flow): Flow[] | null {
  return flows && flows.map((flow) => (flow.id === next.id ? next : flow));
}

export const useFlowStore = create<FlowState>()((set, get) => {
  async function reach<Value>(read: () => Promise<Value>): Promise<Value | undefined> {
    try {
      const value = await read();
      set({ unreachable: false });
      return value;
    } catch {
      set({ unreachable: true });
      return undefined;
    }
  }

  function store(flow: Flow) {
    set((state) => ({ flows: replace(state.flows, flow), found: { ...state.found, [flow.id]: flow } }));
  }

  async function keepOpen(flow: Flow | null): Promise<Flow | null> {
    const known = flow && get().found[flow.id];
    if (!flow || !known || !isOpen(known)) return flow;
    const opened = await getContainer().amounts.openFlow(flow);
    return opened.ok ? opened.value : flow;
  }

  async function perform<Value, Failure extends string>(
    flowId: number | null,
    action: () => Promise<Result<Value, Failure>>,
  ): Promise<Result<Value, Failure>> {
    return inOrder(async () => {
      const outcome = await action();
      if (outcome.ok) {
        await Promise.all([
          get().loadFlows(),
          flowId === null ? undefined : get().loadFlow(flowId),
          useWalletStore.getState().loadBalances(),
        ]);
      }
      return outcome;
    });
  }

  return {
    flows: null,
    found: {},
    runs: {},
    transactions: {},
    now: 0,
    unreachable: false,
    loadFlows: async () => {
      const { account } = useWalletStore.getState();
      if (!account) return;
      const { flows, clock } = getContainer();
      const list = await reach(async () => Promise.all((await flows.list(account)).map(keepOpen)));
      if (!list || useWalletStore.getState().account !== account) return;
      set({ flows: list.filter((flow) => flow !== null), now: clock.now() });
    },
    loadFlow: async (flowId) => {
      const { flows, clock } = getContainer();
      const flow = await reach(async () => keepOpen(await flows.find(flowId)));
      if (flow === undefined) return;
      set((state) => ({
        found: { ...state.found, [flowId]: flow },
        flows: flow ? replace(state.flows, flow) : state.flows,
        now: clock.now(),
      }));
    },
    loadRuns: async (flowId) => {
      const { flows, runs } = getContainer();
      const list = await reach(async () => {
        const flow = get().found[flowId] ?? (await flows.find(flowId));
        return flow ? runs.listByFlow(flow) : [];
      });
      if (list) set((state) => ({ runs: { ...state.runs, [flowId]: list } }));
    },
    loadTransaction: async (run) => {
      const hash = await reach(() => getContainer().runs.findTransaction(run));
      if (hash !== undefined) {
        set((state) => ({ transactions: { ...state.transactions, [transactionKey(run)]: hash } }));
      }
    },
    openFlows: async (flowIds) => {
      for (const flowId of flowIds) {
        const flow = get().found[flowId] ?? get().flows?.find((entry) => entry.id === flowId);
        if (!flow) continue;
        const opened = await getContainer().amounts.openFlow(flow);
        if (!opened.ok) {
          reportFailure(opened.error);
          return false;
        }
        store(opened.value);
      }
      return true;
    },
    openRuns: async (flowId) => {
      const flow = get().found[flowId];
      const runs = get().runs[flowId];
      if (!flow || !runs) return false;
      const opened = await getContainer().amounts.openRuns(flow, runs);
      if (!opened.ok) {
        reportFailure(opened.error);
        return false;
      }
      set((state) => ({ runs: { ...state.runs, [flowId]: opened.value } }));
      return true;
    },
    rehearse: async (draft) => {
      const { account } = useWalletStore.getState();
      if (!account) return { ok: false, error: "no-wallet" };
      return getContainer().rehearseFlow(account, draft);
    },
    publish: async (draft, approveFirstRun, onStage) => {
      const { account } = useWalletStore.getState();
      if (!account) return { ok: false, error: "no-wallet" };
      const published = await perform(null, () => getContainer().publishFlow(account, draft, approveFirstRun, onStage));
      if (published.ok) await get().loadFlow(published.value.flowId);
      return published;
    },
    fund: (flowId, amount) => perform(flowId, () => getContainer().fundFlow(flowId, amount)),
    withdraw: (flowId) => perform(flowId, () => getContainer().withdrawPot(flowId)),
    approve: (flowId) => perform(flowId, () => getContainer().approveNextRun(flowId)),
    revoke: (flowId) => perform(flowId, () => getContainer().revokeFlow(flowId)),
    run: async (flow, inputs) => {
      const outcome = await perform(flow.id, () => getContainer().runFlow(flow, inputs));
      if (outcome.ok) await get().loadRuns(flow.id);
      return outcome;
    },
    settle: async (flow, run) => {
      const outcome = await perform(flow.id, () => getContainer().settleRun(flow, run));
      await get().loadRuns(flow.id);
      return outcome;
    },
  };
});

useWalletStore.subscribe((state, previous) => {
  if (state.account !== previous.account) useFlowStore.setState({ flows: null, found: {}, runs: {} });
});
