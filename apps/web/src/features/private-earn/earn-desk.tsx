"use client";

import { PlayIcon } from "@phosphor-icons/react";
import { Button } from "@/shared/ui/button";
import { useEarnStore } from "@/shared/stores/earn-store";
import { ACTIVITY_LABELS } from "./copy";
import { DepositForm } from "./deposit-form";
import { MainnetOffline } from "./mainnet-offline";
import { PositionView } from "./position-view";

export function EarnDesk() {
  const { position, offline, activity, open } = useEarnStore();

  if (offline) return <MainnetOffline busy={activity !== null} onRetry={open} />;
  if (!position)
    return (
      <div className="grid gap-4">
        <h3 className="text-base">Try it with test money</h3>
        <p className="text-sm text-pretty text-slate">
          A local copy of BNB mainnet with the real Privacy Pools and Aave contracts. You get a test wallet with 1,000 USDT that has no value.
        </p>
        <Button size="lg" icon={<PlayIcon size={16} weight="fill" />} busy={activity !== null} onClick={open}>
          {activity ? ACTIVITY_LABELS[activity] : "Open the simulation"}
        </Button>
      </div>
    );
  if (position.status === "empty")
    return <DepositForm available={position.available} />;
  return <PositionView position={position} />;
}
