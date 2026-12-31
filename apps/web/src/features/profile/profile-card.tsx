"use client";

import { shortenAddress } from "@hushpot/domain";
import { ArrowUpRightIcon } from "@phosphor-icons/react";
import { NETWORK } from "@/composition/container";
import { NetworkChip } from "@/shared/brand/network-chip";
import { WalletAvatar } from "@/shared/brand/wallet-avatar";
import { useWalletStore } from "@/shared/stores/wallet-store";
import { ButtonLink } from "@/shared/ui/button";
import { CopyButton } from "@/shared/ui/copy-button";

export function ProfileCard() {
  const account = useWalletStore((state) => state.account);
  if (!account) return null;
  return (
    <section
      aria-labelledby="profile-wallet"
      className="flex flex-wrap items-center justify-between gap-5 rounded-panel bg-paper p-6 shadow-node ring-1 ring-ink/5 sm:px-7"
    >
      <div className="flex min-w-0 items-center gap-4">
        <WalletAvatar address={account} size={64} />
        <div className="grid min-w-0 justify-items-start gap-1.5">
          <h2 id="profile-wallet" title={account} className="font-mono text-lg tracking-tight">
            {shortenAddress(account)}
          </h2>
          <NetworkChip className="h-8! pl-1! text-xs! [&_img]:size-3.5" />
        </div>
      </div>
      <div className="flex flex-wrap gap-2">
        <CopyButton text={account} label="Copy address" variant="secondary" />
        {NETWORK.explorer && (
          <ButtonLink
            href={`${NETWORK.explorer}/address/${account}`}
            target="_blank"
            rel="noreferrer"
            variant="quiet"
          >
            BscScan
            <ArrowUpRightIcon size={16} aria-hidden="true" />
          </ButtonLink>
        )}
      </div>
    </section>
  );
}
