"use client";

import { ArrowUpRightIcon } from "@phosphor-icons/react";
import { BrandLogo } from "@/shared/brand/brand-logo";
import { Button } from "@/shared/ui/button";
import { FallingCoins } from "./falling-coins";
import { useFaucet } from "./use-faucet";

const BNB_FAUCET = "https://www.bnbchain.org/en/testnet-faucet";

export function Faucet() {
  const { claim, claims, claiming, disabled, label } = useFaucet();
  return (
    <div className="flex flex-1 flex-col overflow-hidden rounded-panel bg-seal-soft">
      <div className="relative flex flex-1 flex-col justify-center gap-4 overflow-hidden p-5">
        <FallingCoins drop={claims} />
        <div className="relative grid max-w-[13rem] gap-1">
          <h3 className="text-base">Need test money?</h3>
          <p className="text-sm text-pretty text-slate">The faucet is free. Use it as often as you like.</p>
        </div>
        <Button data-tour="faucet" busy={claiming} disabled={disabled} onClick={claim} variant="secondary" className="relative self-start">
          {label}
        </Button>
      </div>
      <a
        data-tour="test-bnb"
        href={BNB_FAUCET}
        target="_blank"
        rel="noreferrer"
        className="flex min-h-13 items-center gap-2.5 border-t border-seal/12 px-5 py-2.5 text-sm transition-colors hover:bg-seal/6"
      >
        <BrandLogo name="bnb" size={24} />
        Get test BNB for network fees
        <ArrowUpRightIcon size={16} aria-hidden="true" className="ml-auto shrink-0 text-slate" />
      </a>
    </div>
  );
}
