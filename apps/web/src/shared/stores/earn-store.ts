"use client";

import type { EarnFailure, EarnPosition, EarnStage, Result } from "@hushpot/application";
import { shortenAddress, type Address } from "@hushpot/domain";
import { create } from "zustand";
import { getPrivateEarn } from "@/composition/private-earn";
import { EARN_FAILURES } from "@/shared/copy/failures";
import { formatUsdt } from "@/shared/lib/format-usdt";
import { useNoticeStore } from "./notice-store";

export type EarnActivity = "opening" | "approving" | "skipping" | EarnStage;

type EarnState = {
  position: EarnPosition | null;
  offline: boolean;
  activity: EarnActivity | null;
  open: () => Promise<void>;
  deposit: (amount: bigint) => Promise<void>;
  passReview: () => Promise<void>;
  skipMonth: () => Promise<void>;
  withdraw: (recipient: Address) => Promise<void>;
  newWallet: () => Promise<Address>;
};

const DAYS_PER_SKIP = 30;

export const useEarnStore = create<EarnState>()((set, get) => {
  const { notify } = useNoticeStore.getState();
  const follow = (activity: EarnActivity) => set({ activity });

  function settle<Value>(result: Result<Value, EarnFailure>): result is { ok: true; value: Value } {
    const offline = !result.ok && result.error === "offline";
    set({ activity: null, offline });
    if (!result.ok && result.error !== "offline") notify(EARN_FAILURES[result.error], "stop");
    return result.ok;
  }

  async function update(start: EarnActivity, work: (earn: Awaited<ReturnType<typeof getPrivateEarn>>) => Promise<Result<EarnPosition, EarnFailure>>) {
    follow(start);
    const result = await work(await getPrivateEarn());
    if (settle(result)) set({ position: result.value });
  }

  return {
    position: null,
    offline: false,
    activity: null,
    open: () => update("opening", (earn) => earn.read()),
    deposit: (amount) => update("proving", (earn) => earn.deposit(amount, follow)),
    passReview: () => update("approving", (earn) => earn.passReview()),
    skipMonth: () => update("skipping", (earn) => earn.skipDays(DAYS_PER_SKIP)),
    newWallet: async () => (await getPrivateEarn()).newWallet(),
    withdraw: async (recipient) => {
      follow("proving");
      const earn = await getPrivateEarn();
      const result = await earn.withdraw(recipient, follow);
      if (!settle(result)) return;
      notify(`${formatUsdt(result.value)} reached ${shortenAddress(recipient)}`);
      await get().open();
    },
  };
});
