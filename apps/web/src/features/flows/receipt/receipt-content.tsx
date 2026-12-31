"use client";

import type { Flow, Run } from "@hushpot/domain";
import { FilePdfIcon } from "@phosphor-icons/react";
import { useCallback, useState } from "react";
import { useReveal } from "@/shared/lib/use-reveal";
import { useFlowStore } from "@/shared/stores/flow-store";
import { useWalletStore } from "@/shared/stores/wallet-store";
import { Button } from "@/shared/ui/button";
import { BackLink } from "../ui/back-link";
import { NavyPanel } from "../ui/navy-panel";
import { ReceiptInvoice } from "./receipt-invoice";
import { ReceiptPaper } from "./receipt-paper";
import { useSavePdf } from "./use-save-pdf";
import { ViewerSwitch } from "./viewer-switch";
import { findViewer, type ReceiptViewer } from "./viewers";

export function ReceiptContent({ flow, run }: { flow: Flow; run: Run }) {
  const account = useWalletStore((state) => state.account);
  const ownView = account === flow.owner ? "owner" : account === flow.accountant ? "accountant" : "public";
  const [viewer, setViewer] = useState<ReceiptViewer>(ownView);
  const openRuns = useFlowStore((state) => state.openRuns);
  const { revealed, opening, reveal } = useReveal(useCallback(() => openRuns(flow.id), [openRuns, flow.id]));
  const needsReveal = findViewer(viewer)?.opensAmounts ?? false;
  const { printing, savePdf } = useSavePdf(`HushPot receipt ${flow.id}-${run.id}`);

  async function openAndSave() {
    if (!needsReveal || revealed || (await reveal(true))) savePdf();
  }

  return (
    <>
      <header className="grid gap-4 pt-6 pb-7">
        <BackLink href={`/flows/${flow.id}`}>{flow.name}</BackLink>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h1 className="text-headline">Receipt for run {run.id}</h1>
          <Button data-tour="save-pdf" variant="secondary" icon={<FilePdfIcon size={18} />} busy={opening || printing} onClick={openAndSave}>
            Save as PDF
          </Button>
        </div>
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
      {printing && <ReceiptInvoice flow={flow} run={run} view={{ viewer, opened: true }} />}
    </>
  );
}
