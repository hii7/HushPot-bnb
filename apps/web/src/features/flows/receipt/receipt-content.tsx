"use client";

import type { Flow, Run } from "@hushpot/domain";
import { useCallback, useState } from "react";
import { useReveal } from "@/shared/lib/use-reveal";
import { useFlowStore } from "@/shared/stores/flow-store";
import { useWalletStore } from "@/shared/stores/wallet-store";
import { BackLink } from "../ui/back-link";
import { NavyPanel } from "../ui/navy-panel";
import { ReceiptPaper } from "./receipt-paper";
import { ViewerSwitch } from "./viewer-switch";
import { findViewer, type ReceiptViewer } from "./viewers";

export function ReceiptContent({ flow, run }: { flow: Flow; run: Run }) {
  const account = useWalletStore((state) => state.account);
  const ownView = account === flow.owner ? "owner" : account === flow.accountant ? "accountant" : "public";
  const [viewer, setViewer] = useState<ReceiptViewer>(ownView);
  const openRuns = useFlowStore((state) => state.openRuns);
  const { revealed, opening, reveal } = useReveal(useCallback(() => openRuns(flow.id), [openRuns, flow.id]));
  const needsReveal = findViewer(viewer)?.opensAmounts ?? false;

  return (
    <>
      <header className="grid gap-4 pt-6 pb-7">
        <BackLink href={`/flows/${flow.id}`}>{flow.name}</BackLink>
        <h1 className="text-headline">Receipt for run {run.id}</h1>
      </header>
      <NavyPanel
        className="grid gap-8 px-3 py-8 max-sm:-mx-5 sm:rounded-panel sm:px-8 sm:py-12 max-sm:[&>div:nth-child(2)]:px-2"
      >
        <ViewerSwitch
          flow={flow}
          viewer={viewer}
          revealed={revealed}
          onViewer={setViewer}
          opening={opening}
          canOpen={ownView !== "public"}
          onReveal={(next) => void reveal(next)}
        />
        <ReceiptPaper flow={flow} run={run} view={{ viewer, opened: revealed || !needsReveal }} canSettle={ownView === "owner"} />
      </NavyPanel>
    </>
  );
}
