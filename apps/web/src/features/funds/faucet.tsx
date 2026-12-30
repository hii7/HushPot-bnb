"use client";

import { Button } from "@/shared/ui/button";
import { FallingCoins } from "./falling-coins";
import { useFaucet } from "./use-faucet";

export function Faucet() {
  const { claim, claims, claiming, disabled, label } = useFaucet();
  return (
    <div className="relative mt-auto grid gap-4 overflow-hidden rounded-panel bg-seal-soft p-5">
      <FallingCoins drop={claims} />
      <div className="relative grid max-w-[13rem] gap-1">
        <h3 className="text-base">Need test money?</h3>
        <p className="text-sm text-pretty text-slate">The faucet is free. Use it as often as you like.</p>
      </div>
      <Button busy={claiming} disabled={disabled} onClick={claim} variant="secondary" className="relative justify-self-start">
        {label}
      </Button>
    </div>
  );
}
