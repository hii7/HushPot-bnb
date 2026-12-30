"use client";

import { FAUCET_AMOUNT } from "@hushpot/application";
import { formatAmount } from "@hushpot/domain";
import { useState } from "react";
import { useNoticeStore } from "@/shared/stores/notice-store";
import { useWalletStore } from "@/shared/stores/wallet-store";

const FAUCET_LABEL = `${formatAmount(FAUCET_AMOUNT, "USDC", 0)} test USDC`;

export function useFaucet() {
  const loaded = useWalletStore((state) => state.balances !== null);
  const claimTestFunds = useWalletStore((state) => state.claimTestFunds);
  const notify = useNoticeStore((state) => state.notify);
  const [claiming, setClaiming] = useState(false);
  const [claims, setClaims] = useState(0);

  async function claim() {
    setClaiming(true);
    await claimTestFunds();
    setClaiming(false);
    setClaims((count) => count + 1);
    notify(`${FAUCET_LABEL} added`);
  }

  return {
    claim,
    claims,
    claiming,
    disabled: !loaded || claiming,
    label: claiming ? "Getting test USDC" : `Get ${FAUCET_LABEL}`,
  };
}
