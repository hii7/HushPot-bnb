"use client";

import { formatAmount } from "@hushpot/domain";
import { useState } from "react";
import { useNoticeStore } from "@/shared/stores/notice-store";
import { FAUCET_AMOUNT, reportFailure, useWalletStore } from "@/shared/stores/wallet-store";

const FAUCET_LABEL = `${formatAmount(FAUCET_AMOUNT, "USDC", 0)} test USDC`;

export function useFaucet() {
  const loaded = useWalletStore((state) => state.balances !== null);
  const claimTestFunds = useWalletStore((state) => state.claimTestFunds);
  const notify = useNoticeStore((state) => state.notify);
  const [claiming, setClaiming] = useState(false);
  const [claims, setClaims] = useState(0);

  async function claim() {
    setClaiming(true);
    const result = await claimTestFunds();
    setClaiming(false);
    if (!result.ok) return reportFailure(result.error);
    setClaims((count) => count + 1);
    notify(`${FAUCET_LABEL} added`);
  }

  return {
    claim,
    claims,
    claiming,
    disabled: !loaded || claiming,
    label: claiming ? "Confirm in your wallet" : `Get ${FAUCET_LABEL}`,
  };
}
