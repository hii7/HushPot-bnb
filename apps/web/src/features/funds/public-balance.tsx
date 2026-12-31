"use client";

import { EyeIcon } from "@phosphor-icons/react";
import type { Ref } from "react";
import { useWalletStore } from "@/shared/stores/wallet-store";
import { BalanceFigure } from "./balance-figure";
import { BalanceHeading } from "./balance-heading";
import { Faucet } from "./faucet";

export function PublicBalance({ figureRef }: { figureRef: Ref<HTMLSpanElement> }) {
  const account = useWalletStore((state) => state.account);
  const amount = useWalletStore((state) => state.balances?.publicUsdc ?? null);

  return (
    <section
      aria-labelledby="public-balance"
      className="flex flex-col gap-5 rounded-panel bg-paper p-6 shadow-node ring-1 ring-ink/5 sm:p-7"
    >
      <BalanceHeading id="public-balance" token="USDC" title="Test USDC">
        <span className="flex h-8 items-center gap-1.5 rounded-full bg-earn px-3 text-xs">
          <EyeIcon size={14} aria-hidden="true" />
          Public
        </span>
      </BalanceHeading>
      <div>
        <BalanceFigure ref={figureRef} loaded={amount !== null} value={amount} seed={account ?? "public"} token="USDC" />
        <p className="text-sm text-slate">Anyone can read this on a block explorer.</p>
      </div>
      <Faucet />
    </section>
  );
}
