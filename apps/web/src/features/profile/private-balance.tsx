"use client";

import { EyeIcon, EyeSlashIcon, LockSimpleIcon } from "@phosphor-icons/react";
import type { ReactNode, Ref } from "react";
import { NavyBackdrop } from "@/shared/brand/navy-backdrop";
import { useWalletStore } from "@/shared/stores/wallet-store";
import { Button } from "@/shared/ui/button";
import { BalanceFigure } from "./balance-figure";
import { BalanceHeading } from "./balance-heading";

type PrivateBalanceProps = {
  figureRef: Ref<HTMLSpanElement>;
  seed: string;
  revealed: boolean;
  opening: boolean;
  receiving: boolean;
  onToggle: () => void;
  children: ReactNode;
};

export function PrivateBalance({ figureRef, seed, revealed, opening, receiving, onToggle, children }: PrivateBalanceProps) {
  const balances = useWalletStore((state) => state.balances);

  return (
    <section
      aria-labelledby="private-balance"
      className="relative isolate flex flex-col gap-5 overflow-hidden rounded-panel bg-seal-deep p-6 text-white shadow-float sm:p-7"
    >
      <NavyBackdrop />
      <BalanceHeading id="private-balance" token="cUSDC" title="Private USDC">
        <span className="flex h-8 items-center gap-1.5 rounded-full bg-paper px-3 text-xs text-seal-deep night:text-ink">
          <LockSimpleIcon size={14} aria-hidden="true" />
          Encrypted
        </span>
      </BalanceHeading>
      <div>
        <div className="flex flex-wrap items-center justify-between gap-x-4">
          <BalanceFigure
            ref={figureRef}
            loaded={balances !== null}
            value={revealed ? (balances?.privateUsdc ?? null) : null}
            seed={seed}
            token="cUSDC"
            onNavy
            dimmed={receiving}
          />
          <Button
            data-tour="reveal-balance"
            disabled={balances === null}
            busy={opening}
            icon={revealed ? <EyeSlashIcon size={16} /> : <EyeIcon size={16} />}
            onClick={onToggle}
            variant="onNavy"
          >
            {opening ? "Sign in your wallet" : revealed ? "Hide balance" : "Reveal balance"}
          </Button>
        </div>
        <p className="text-sm">Only you can open this balance.</p>
      </div>
      <div className="mt-auto rounded-panel bg-paper p-5 text-ink">
        {children}
      </div>
    </section>
  );
}
