import type { Flow } from "@hushpot/domain";
import dynamic from "next/dynamic";
import type { ComponentType } from "react";

export type FlowDialogName = "run" | "fund" | "withdraw" | "revoke";

export type FlowDialogProps = { flow: Flow; onClose: () => void };

export const FLOW_DIALOGS: Record<FlowDialogName, ComponentType<FlowDialogProps>> = {
  run: dynamic(() => import("../dialogs/run-dialog").then((module) => module.RunDialog)),
  fund: dynamic(() => import("../dialogs/fund-dialog").then((module) => module.FundDialog)),
  withdraw: dynamic(() => import("../dialogs/withdraw-dialog").then((module) => module.WithdrawDialog)),
  revoke: dynamic(() => import("../dialogs/revoke-dialog").then((module) => module.RevokeDialog)),
};
