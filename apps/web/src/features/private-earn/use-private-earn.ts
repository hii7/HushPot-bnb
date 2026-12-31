"use client";

import type { EarnFailure, EarnPosition, EarnStage, Result } from "@hushpot/application";
import { shortenAddress, type Address } from "@hushpot/domain";
import { useState } from "react";
import { getPrivateEarn } from "@/composition/private-earn";
import { useNoticeStore } from "@/shared/stores/notice-store";
import { EARN_FAILURES } from "./copy";
import { formatUsdt } from "./format-usdt";

export type EarnActivity = "opening" | "approving" | "skipping" | EarnStage;

export function usePrivateEarn() {
  const notify = useNoticeStore((state) => state.notify);
  const [position, setPosition] = useState<EarnPosition | null>(null);
  const [offline, setOffline] = useState(false);
  const [activity, setActivity] = useState<EarnActivity | null>(null);

  function settle<Value>(result: Result<Value, EarnFailure>): result is { ok: true; value: Value } {
    setActivity(null);
    setOffline(!result.ok && result.error === "offline");
    if (!result.ok && result.error !== "offline") notify(EARN_FAILURES[result.error], "stop");
    return result.ok;
  }

  async function update(start: EarnActivity, work: () => Promise<Result<EarnPosition, EarnFailure>>) {
    setActivity(start);
    const result = await work();
    if (settle(result)) setPosition(result.value);
    return result.ok;
  }

  return {
    position,
    offline,
    activity,
    open: () => update("opening", async () => (await getPrivateEarn()).read()),
    deposit: (amount: bigint) =>
      update("proving", async () => (await getPrivateEarn()).deposit(amount, setActivity)),
    passReview: () => update("approving", async () => (await getPrivateEarn()).passReview()),
    skipMonth: () => update("skipping", async () => (await getPrivateEarn()).skipDays(30)),
    newWallet: async () => (await getPrivateEarn()).newWallet(),
    async withdraw(recipient: Address) {
      setActivity("proving");
      const earn = await getPrivateEarn();
      const result = await earn.withdraw(recipient, setActivity);
      if (!settle(result)) return;
      notify(`${formatUsdt(result.value)} reached ${shortenAddress(recipient)}`);
      await update("opening", () => earn.read());
    },
  };
}

export type PrivateEarnDesk = ReturnType<typeof usePrivateEarn>;
