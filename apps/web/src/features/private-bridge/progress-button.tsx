"use client";

import type { ReactNode } from "react";
import { useBridgeStore, type BridgeActivity } from "@/shared/stores/bridge-store";
import { useWalletStore } from "@/shared/stores/wallet-store";
import { GateAction } from "@/shared/wallet/wallet-gate";
import { Button } from "@/shared/ui/button";
import { ACTIVITY_LABELS } from "./copy";

const STEPS: Partial<Record<BridgeActivity, string>> = {
  arriving: "Step 1 of 2: the test USDC arrives in your wallet",
  encrypting: "Step 2 of 2: it becomes private",
};

type ProgressButtonProps = { note: string; icon: ReactNode; onClick: () => void; children: ReactNode };

export function ProgressButton({ note, icon, onClick, children }: ProgressButtonProps) {
  const activity = useBridgeStore((state) => state.activity);
  const status = useWalletStore((state) => state.status);

  if (status === "not-live") return <p className="text-sm text-slate">HushPot is not on testnet yet, so nothing can arrive here.</p>;
  return (
    <>
      <p className="text-xs text-pretty text-slate">{(activity && STEPS[activity]) ?? note}</p>
      {status === "ready" || status === "checking" ? (
        <Button size="lg" icon={icon} disabled={status === "checking"} busy={activity !== null} onClick={onClick}>
          {activity ? ACTIVITY_LABELS[activity] : children}
        </Button>
      ) : (
        <GateAction status={status} />
      )}
    </>
  );
}
