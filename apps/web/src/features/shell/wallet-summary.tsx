"use client";

import { EyeIcon, EyeSlashIcon } from "@phosphor-icons/react";
import { shortenAddress } from "@hushpot/domain";
import Link from "next/link";
import { useEffect } from "react";
import { NetworkChip } from "@/shared/brand/network-chip";
import { TokenLogo } from "@/shared/brand/token-logo";
import { WalletAvatar } from "@/shared/brand/wallet-avatar";
import { useReveal } from "@/shared/lib/use-reveal";
import { useWalletStore } from "@/shared/stores/wallet-store";
import { Button } from "@/shared/ui/button";
import { SealedAmount } from "@/shared/ui/sealed-amount";

function ConnectedWallet() {
  const account = useWalletStore((state) => state.account);
  const openBalance = useWalletStore((state) => state.openBalance);
  const balances = useWalletStore((state) => state.balances);
  const loadBalances = useWalletStore((state) => state.loadBalances);
  const { revealed, opening, reveal } = useReveal(openBalance);

  useEffect(() => {
    void loadBalances();
  }, [loadBalances, account]);

  if (!account) return null;

  return (
    <div className="flex items-center gap-2">
      <span className="hidden lg:block">
        <NetworkChip />
      </span>
      <div className="flex h-10 items-center gap-1 rounded-full bg-paper pr-1 pl-3 text-sm ring-1 ring-line">
        <Link href="/profile" title="Open your profile" className="flex h-full items-center gap-2.5 rounded-full">
          <span className="sr-only">Private balance: </span>
          <TokenLogo token="cUSDC" size={18} />
          <SealedAmount value={revealed ? (balances?.privateUsdc ?? null) : null} seed={account} />
        </Link>
        <button
          type="button"
          onClick={() => void reveal(!revealed)}
          disabled={opening}
          aria-pressed={revealed}
          aria-label={revealed ? "Hide balance" : "Reveal balance"}
          className="grid size-8 place-items-center rounded-full text-slate transition-colors hover:bg-mist hover:text-ink"
        >
          {revealed ? <EyeSlashIcon size={16} /> : <EyeIcon size={16} />}
        </button>
        <span className="flex items-center gap-2 rounded-full bg-mist p-1 max-[429px]:hidden md:max-lg:hidden xl:pr-3">
          <WalletAvatar address={account} size={24} />
          <span className="hidden font-mono text-xs text-slate xl:block">{shortenAddress(account)}</span>
        </span>
      </div>
    </div>
  );
}

function ConnectButton() {
  const connect = useWalletStore((state) => state.connect);
  return (
    <Button data-tour="connect" size="sm" className="h-10!" onClick={() => void connect()}>
      Connect
    </Button>
  );
}

export function WalletSummary() {
  const status = useWalletStore((state) => state.status);
  if (status === "ready") return <ConnectedWallet />;
  return status === "disconnected" ? <ConnectButton /> : null;
}
