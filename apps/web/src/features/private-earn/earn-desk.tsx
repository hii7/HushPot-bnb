"use client";

import { PlayIcon } from "@phosphor-icons/react";
import { Button } from "@/shared/ui/button";
import { CopyButton } from "@/shared/ui/copy-button";
import { ACTIVITY_LABELS } from "./copy";
import { DepositForm } from "./deposit-form";
import { PositionView } from "./position-view";
import { usePrivateEarn } from "./use-private-earn";

const START_COMMAND = "pnpm mainnet:simulate";

export function EarnDesk() {
  const desk = usePrivateEarn();
  const { position, offline, activity, open } = desk;

  if (offline)
    return (
      <div className="grid gap-4">
        <h3 className="text-lg">The simulated mainnet is not running</h3>
        <p className="text-sm text-slate">Start it in the HushPot folder, then try again.</p>
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-control bg-mist py-1.5 pr-1.5 pl-3.5">
          <code className="font-mono text-xs">{START_COMMAND}</code>
          <CopyButton text={START_COMMAND} label="Copy command" />
        </div>
        <Button size="lg" busy={activity !== null} onClick={open}>
          Try again
        </Button>
      </div>
    );
  if (!position)
    return (
      <div className="grid gap-4">
        <h3 className="text-lg">Try it with test money</h3>
        <p className="text-sm text-pretty text-slate">
          A local copy of BNB mainnet with the real Privacy Pools and Aave contracts. You get a test wallet with 1,000 USDT that has no value.
        </p>
        <Button size="lg" icon={<PlayIcon size={16} weight="fill" />} busy={activity !== null} onClick={open}>
          {activity ? ACTIVITY_LABELS[activity] : "Open the simulation"}
        </Button>
      </div>
    );
  if (position.status === "empty")
    return <DepositForm available={position.available} activity={activity} deposit={desk.deposit} />;
  return <PositionView position={position} desk={desk} />;
}
