"use client";

import type { EarnPosition } from "@hushpot/application";
import { formatAmount } from "@hushpot/domain";
import { FastForwardIcon, SealCheckIcon } from "@phosphor-icons/react";
import { Button } from "@/shared/ui/button";
import { StatusLabel } from "@/shared/ui/status-label";
import { formatUsdt, toCents } from "@/shared/lib/format-usdt";
import { useEarnStore } from "@/shared/stores/earn-store";
import { ACTIVITY_LABELS } from "./copy";
import { WithdrawForm } from "./withdraw-form";

export function PositionView({ position }: { position: EarnPosition }) {
  const activity = useEarnStore((state) => state.activity);
  const passReview = useEarnStore((state) => state.passReview);
  const skipMonth = useEarnStore((state) => state.skipMonth);
  const reviewing = position.status === "in-review";
  const earned = toCents(position.worth) - position.deposited;

  return (
    <div className="grid gap-5">
      <div className="grid gap-2">
        <span className="flex items-center justify-between gap-3">
          <span className="text-sm text-slate">Worth now</span>
          <StatusLabel tone={reviewing ? "warn" : "ok"}>{reviewing ? "In review" : "Earning"}</StatusLabel>
        </span>
        <p className="text-2xl tracking-tight tabular-nums">
          {formatAmount(toCents(position.worth), "USDC")} <span className="text-base text-slate">USDT</span>
        </p>
        <p className="text-sm text-slate">
          {earned > 0n
            ? `${formatUsdt(earned)} earned on ${formatUsdt(position.deposited)}`
            : `From your deposit of ${formatUsdt(position.deposited)}`}
        </p>
      </div>
      {reviewing ? (
        <div className="grid gap-4 border-t border-line pt-5">
          <p className="text-sm text-pretty text-slate">
            Privacy Pools screens every deposit before it can leave. On mainnet this often takes under an hour, but it can take 7 days.
          </p>
          <Button icon={<SealCheckIcon size={18} />} size="lg" busy={activity !== null} onClick={passReview}>
            {activity ? ACTIVITY_LABELS[activity] : "Simulate the approval"}
          </Button>
        </div>
      ) : (
        <>
          <Button variant="secondary" icon={<FastForwardIcon size={18} />} busy={activity !== null} onClick={skipMonth}>
            {activity === "skipping" ? ACTIVITY_LABELS.skipping : "Skip 30 days"}
          </Button>
          <WithdrawForm />
        </>
      )}
    </div>
  );
}
