"use client";

import { useState } from "react";
import { useFlowStore } from "@/shared/stores/flow-store";
import { useNoticeStore } from "@/shared/stores/notice-store";
import { Button } from "@/shared/ui/button";
import { FLOW_FAILURES } from "@/shared/copy/failures";

export function ApproveButton({ flowId, className }: { flowId: number; className?: string }) {
  const approve = useFlowStore((state) => state.approve);
  const notify = useNoticeStore((state) => state.notify);
  const [busy, setBusy] = useState(false);

  async function approveNextRun() {
    setBusy(true);
    const result = await approve(flowId);
    setBusy(false);
    if (result.ok) notify("Approved for one run");
    else notify(FLOW_FAILURES[result.error].title, "stop");
  }

  return (
    <Button busy={busy} onClick={approveNextRun} className={className}>
      {busy ? "Approving" : "Approve next run"}
    </Button>
  );
}
