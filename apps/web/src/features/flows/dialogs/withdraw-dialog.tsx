"use client";

import { useFlowStore } from "@/shared/stores/flow-store";
import { useNoticeStore } from "@/shared/stores/notice-store";
import type { FlowDialogProps } from "../detail/flow-dialogs";
import { FLOW_FAILURES } from "@/shared/copy/failures";
import { RouteStrip } from "../ui/route-strip";
import { ConfirmDialog } from "./confirm-dialog";
import { BALANCE_END, potEnd } from "./route-ends";

export function WithdrawDialog({ flow, onClose }: FlowDialogProps) {
  const withdraw = useFlowStore((state) => state.withdraw);
  const notify = useNoticeStore((state) => state.notify);

  async function withdrawPot() {
    const result = await withdraw(flow.id);
    if (result.ok) notify("The pot is back in your private balance");
    else notify(FLOW_FAILURES[result.error].title, "stop");
  }

  return (
    <ConfirmDialog
      title="Withdraw the whole pot?"
      confirm="Withdraw everything"
      busyLabel="Withdrawing"
      picture={<RouteStrip from={potEnd(flow)} to={BALANCE_END} />}
      onConfirm={withdrawPot}
      onClose={onClose}
    >
      <p>Everything left in this pot goes back to your private balance. The amount stays encrypted.</p>
      {!flow.revoked && <p>Until you add money again, every step of this flow is paid 0.</p>}
    </ConfirmDialog>
  );
}
