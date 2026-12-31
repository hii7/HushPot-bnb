"use client";

import type { Balances, Result, WalletFailure, WalletSession } from "@hushpot/application";
import type { Address } from "@hushpot/domain";
import { create } from "zustand";
import { getContainer, NETWORK } from "@/composition/container";
import { WALLET_FAILURES } from "@/shared/copy/failures";
import { inOrder } from "./action-queue";
import { useNoticeStore } from "./notice-store";

export type WalletStatus = "checking" | "not-live" | "missing" | "disconnected" | "wrong-network" | "ready";

export const FAUCET_AMOUNT = 10_000_000_000n;

type WalletState = {
  status: WalletStatus;
  account: Address | null;
  balances: Balances | null;
  start: () => () => void;
  connect: () => Promise<void>;
  switchNetwork: () => Promise<void>;
  loadBalances: () => Promise<void>;
  openBalance: () => Promise<boolean>;
  claimTestFunds: () => Promise<Result<null, WalletFailure>>;
  makePrivate: (amount: bigint) => Promise<Result<null, WalletFailure | "insufficient-balance">>;
};

function describe(session: WalletSession | null): Pick<WalletState, "status" | "account"> {
  if (!session) return { status: "disconnected", account: null };
  return { status: session.onRightNetwork ? "ready" : "wrong-network", account: session.account };
}

export function reportFailure(failure: WalletFailure): void {
  useNoticeStore.getState().notify(WALLET_FAILURES[failure].title, "stop");
}

export const useWalletStore = create<WalletState>()((set, get) => {
  async function refresh() {
    const session = await getContainer().wallet.current();
    const next = describe(session);
    set(next.account === get().account ? next : { ...next, balances: null });
  }

  async function request(action: () => Promise<Result<WalletSession, WalletFailure>>) {
    const result = await action();
    if (!result.ok) return reportFailure(result.error);
    set({ ...describe(result.value), balances: null });
  }

  async function perform<Failure extends string>(
    action: (account: Address) => Promise<Result<null, Failure | WalletFailure>>,
  ): Promise<Result<null, Failure | WalletFailure>> {
    const { account } = get();
    if (!account) return { ok: false, error: "no-wallet" };
    const result = await action(account);
    if (result.ok) await get().loadBalances();
    return result;
  }

  return {
    status: "checking",
    account: null,
    balances: null,
    start: () => {
      if (!NETWORK.isLive) {
        set({ status: "not-live" });
        return () => {};
      }
      const { wallet } = getContainer();
      if (!wallet.isInstalled()) {
        set({ status: "missing" });
        return () => {};
      }
      void refresh();
      return wallet.watch(() => void refresh());
    },
    connect: () => request(() => getContainer().wallet.connect()),
    switchNetwork: () => request(() => getContainer().wallet.switchNetwork()),
    loadBalances: async () => {
      const { account, balances } = get();
      if (!account) return;
      const { funds } = getContainer();
      const wasOpen = balances !== null && balances.privateUsdc !== null;
      const [next, opened] = await Promise.all([funds.read(account), wasOpen ? funds.openPrivate(account) : null]);
      if (get().account !== account) return;
      set({ balances: { ...next, privateUsdc: opened?.ok ? opened.value : null } });
    },
    openBalance: async () => {
      const { account } = get();
      if (!account) return false;
      const { funds } = getContainer();
      const opened = await funds.openPrivate(account);
      if (!opened.ok) {
        reportFailure(opened.error);
        return false;
      }
      const balances = get().balances ?? (await funds.read(account));
      set({ balances: { ...balances, privateUsdc: opened.value } });
      return true;
    },
    claimTestFunds: () => inOrder(() => perform((account) => getContainer().mint(account, FAUCET_AMOUNT))),
    makePrivate: (amount) => inOrder(() => perform((account) => getContainer().makePrivate(account, amount))),
  };
});
