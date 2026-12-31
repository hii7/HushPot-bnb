"use client";

import type { BridgeFailure, BridgeOrder, BridgeQuote, BridgeToken } from "@hushpot/application";
import type { Address } from "@hushpot/domain";
import { create } from "zustand";
import { getContainer } from "@/composition/container";
import { getBridgeQuotes } from "@/composition/private-bridge";
import { BRIDGE_FAILURES, FUND_FAILURES } from "@/shared/copy/failures";
import { inOrder } from "./action-queue";
import { useNoticeStore } from "./notice-store";
import { reportFailure, useWalletStore } from "./wallet-store";

export type BridgeForm = { token: BridgeToken | null; amount: string };

export type BridgeActivity = "quoting" | "arriving" | "encrypting";

export type BridgeArrival = { account: Address; quote: BridgeQuote; isPrivate: boolean };

type BridgeState = {
  tokens: readonly BridgeToken[] | null;
  tokensFailed: boolean;
  form: BridgeForm;
  quote: BridgeQuote | null;
  arrival: BridgeArrival | null;
  activity: BridgeActivity | null;
  loadTokens: () => Promise<void>;
  edit: (change: Partial<BridgeForm>) => void;
  requestQuote: (order: BridgeOrder) => Promise<void>;
  bringIn: () => Promise<void>;
  finish: () => Promise<void>;
  startOver: () => void;
};

const NOTHING_QUOTED = { quote: null, arrival: null };
const NO_ANSWER = { ok: false, error: "unavailable" } as const;
const NOT_ARRIVED = "That test USDC is not in your public balance. If it just arrived, try again in a moment";

export const useBridgeStore = create<BridgeState>()((set, get) => {
  const { notify } = useNoticeStore.getState();
  const report = (failure: BridgeFailure) => notify(BRIDGE_FAILURES[failure], "stop");

  async function encrypt(arrival: BridgeArrival) {
    const { account, makePrivate } = useWalletStore.getState();
    if (account !== arrival.account) return set({ activity: null });
    set({ activity: "encrypting" });
    const result = await makePrivate(arrival.quote.arrives).catch(() => NO_ANSWER);
    set({ activity: null });
    if (result.ok) set({ arrival: { ...arrival, isPrivate: true } });
    else if (result.error === "insufficient-balance") notify(NOT_ARRIVED, "stop");
    else notify(FUND_FAILURES[result.error].title, "stop");
  }

  return {
    tokens: null,
    tokensFailed: false,
    form: { token: null, amount: "" },
    ...NOTHING_QUOTED,
    activity: null,
    loadTokens: async () => {
      if (get().tokens) return;
      set({ tokensFailed: false });
      const result = await (await getBridgeQuotes()).tokens();
      set(result.ok ? { tokens: result.value } : { tokensFailed: true });
    },
    edit: (change) => set(({ form }) => ({ form: { ...form, ...change }, ...NOTHING_QUOTED })),
    requestQuote: async (order) => {
      set({ activity: "quoting" });
      const result = await (await getBridgeQuotes()).quote(order);
      set({ activity: null });
      if (result.ok) set({ quote: result.value });
      else report(result.error);
    },
    bringIn: async () => {
      const { quote, activity } = get();
      const { account, loadBalances } = useWalletStore.getState();
      if (!quote || !account || activity) return;
      set({ activity: "arriving" });
      const minted = await inOrder(() => getContainer().mint(account, quote.arrives)).catch(() => NO_ANSWER);
      if (!minted.ok) {
        set({ activity: null });
        return reportFailure(minted.error);
      }
      const arrival = { account, quote, isPrivate: false };
      set({ arrival, activity: "encrypting" });
      void loadBalances();
      await encrypt(arrival);
    },
    finish: async () => {
      const { arrival, activity } = get();
      if (arrival && !arrival.isPrivate && !activity) await encrypt(arrival);
    },
    startOver: () => set(NOTHING_QUOTED),
  };
});
