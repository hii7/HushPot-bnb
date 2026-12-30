"use client";

import type { Flow, Run } from "@hushpot/domain";
import { useState } from "react";
import { useReveal } from "@/shared/lib/use-reveal";
import { useSettlementRefresh } from "../hooks/use-runs";
import { BackLink } from "../ui/back-link";
import { NavyPanel } from "../ui/navy-panel";
import { ReceiptPaper } from "./receipt-paper";
import { ViewerSwitch } from "./viewer-switch";
import { findViewer, type ReceiptViewer } from "./viewers";

export function ReceiptContent({ flow, run }: { flow: Flow; run: Run }) {
  const [viewer, setViewer] = useState<ReceiptViewer>("owner");
  const [revealed, setRevealed] = useReveal();
  const needsReveal = findViewer(viewer)?.opensAmounts ?? false;
  useSettlementRefresh(run);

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
          onReveal={setRevealed}
        />
        <ReceiptPaper flow={flow} run={run} view={{ viewer, opened: revealed || !needsReveal }} />
      </NavyPanel>
    </>
  );
}
