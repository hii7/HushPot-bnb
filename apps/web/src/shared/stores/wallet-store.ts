"use client";

import type { Balances } from "@hushpot/application";
import type { Address } from "@hushpot/domain";
import { create } from "zustand";
import { getContainer } from "@/composition/container";
import { previewAccounts } from "@/composition/preview-accounts";
import { inOrder } from "./action-queue";

type WalletState = {
  account: Address;
  balances: Balances | null;
  loadBalances: () => Promise<void>;
  claimTestFunds: () => Promise<void>;
  makePrivate: (amount: bigint) => Promise<boolean>;
};

export const useWalletStore = create<WalletState>()((set, get) => ({
  account: previewAccounts.owner,
  balances: null,
  loadBalances: async () => set({ balances: await getContainer().balances.read(get().account) }),
  claimTestFunds: () =>
    inOrder(async () => set({ balances: await getContainer().claimTestFunds(get().account) })),
  makePrivate: (amount) =>
    inOrder(async () => {
      const result = await getContainer().makePrivate(get().account, amount);
      if (result.ok) set({ balances: result.value });
      return result.ok;
    }),
}));
