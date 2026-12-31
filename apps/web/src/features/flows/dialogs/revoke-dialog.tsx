"use client";

import { useFlowStore } from "@/shared/stores/flow-store";
import { useNoticeStore } from "@/shared/stores/notice-store";
import type { FlowDialogProps } from "../detail/flow-dialogs";
import { FLOW_FAILURES } from "@/shared/copy/failures";
import { RouteStrip } from "../ui/route-strip";
import { ConfirmDialog } from "./confirm-dialog";
import { agentEnd, potEnd } from "./route-ends";

export function RevokeDialog({ flow, onClose }: FlowDialogProps) {
  const revoke = useFlowStore((state) => state.revoke);
  const notify = useNoticeStore((state) => state.notify);

  async function revokeFlow() {
    const result = await revoke(flow.id);
    if (result.ok) notify("Flow revoked. It cannot run again.");
    else notify(FLOW_FAILURES[result.error].title, "stop");
  }

  return (
    <ConfirmDialog
      title={`Revoke ${flow.name}?`}
      confirm="Revoke for good"
      busyLabel="Revoking"
      tone="danger"
      picture={<RouteStrip from={agentEnd(flow)} to={potEnd(flow)} blocked />}
      onConfirm={revokeFlow}
      onClose={onClose}
    >
      <p>This is permanent. Your agent and you can no longer run this flow, and it cannot be switched back on.</p>
      <p>The rest of the pot is not lost. You can still withdraw it from this page.</p>
    </ConfirmDialog>
  );
}
