"use client";

import { flowStatus, hasEnded, potShortfall, type Flow } from "@hushpot/domain";
import { startTransition, useCallback, useEffect, useState } from "react";
import { useReveal } from "@/shared/lib/use-reveal";
import { useFlowStore } from "@/shared/stores/flow-store";
import { useWalletStore } from "@/shared/stores/wallet-store";
import { Button } from "@/shared/ui/button";
import { useHeadingFocus } from "../hooks/use-heading-focus";
import { Panel } from "../ui/panel";
import { AccessPanel } from "./access-panel";
import { ConnectionPanel } from "./connection-panel";
import { DETAIL_AREAS, DETAIL_GRID } from "./detail-grid";
import { FLOW_DIALOGS, type FlowDialogName } from "./flow-dialogs";
import { FlowHeader } from "./flow-header";
import { PotCard } from "./pot-card";
import { RunHistory } from "./run-history";
import { ShortfallWarning } from "./shortfall-warning";
import { StepItem } from "./step-item";

function describePrivacy({ lastRunAt }: Flow): string {
  return lastRunAt === null
    ? "Locked, and sealed on chain until the first run."
    : "Locked. The first run made the wallets and order public.";
}

export function FlowContent({ flow }: { flow: Flow }) {
  const now = useFlowStore((state) => state.now);
  const openFlows = useFlowStore((state) => state.openFlows);
  const isOwner = useWalletStore((state) => state.account === flow.owner);
  const { revealed, opening, reveal } = useReveal(useCallback(() => openFlows([flow.id]), [openFlows, flow.id]));
  const [dialog, setDialog] = useState<FlowDialogName | null>(null);

  const status = flowStatus(flow, now);
  const canRunAgain = isOwner && !hasEnded(status);
  const shortfall = potShortfall(flow);
  const OpenDialog = dialog && FLOW_DIALOGS[dialog];
  const heading = useHeadingFocus(`${status} ${dialog}`);

  useEffect(() => () => setDialog(null), []);

  function open(name: FlowDialogName) {
    startTransition(() => setDialog(name));
  }

  function close(name: FlowDialogName) {
    setDialog((current) => (current === name ? null : current));
  }

  return (
    <>
      <FlowHeader flow={flow} status={status} isOwner={isOwner} headingRef={heading} onRun={() => open("run")} />
      {canRunAgain && shortfall !== null && shortfall > 0n && (
        <ShortfallWarning flowId={flow.id} shortfall={shortfall} revealed={revealed} />
      )}
      <div className={DETAIL_GRID}>
        <div className={DETAIL_AREAS.pot}>
          <PotCard
            flow={flow}
            isOwner={isOwner}
            canFund={canRunAgain}
            revealed={revealed}
            opening={opening}
            onReveal={(next) => void reveal(next)}
            onFund={() => open("fund")}
            onWithdraw={() => open("withdraw")}
          />
        </div>
        <div className={DETAIL_AREAS.main}>
          <Panel title="Steps" note={describePrivacy(flow)}>
            <ol>
              {flow.steps.map((step) => (
                <StepItem key={step.id} step={step} flowId={flow.id} revealed={revealed} />
              ))}
            </ol>
          </Panel>
          <RunHistory flow={flow} />
          {canRunAgain && <ConnectionPanel flow={flow} />}
        </div>
        <div className={DETAIL_AREAS.side}>
          <AccessPanel flow={flow} />
          {canRunAgain && (
            <Panel title="Revoke" note="Stops this flow for good. The rest of the pot stays yours to withdraw.">
              <Button variant="danger" onClick={() => open("revoke")}>
                Revoke flow
              </Button>
            </Panel>
          )}
        </div>
      </div>
      {OpenDialog && <OpenDialog flow={flow} onClose={() => close(dialog)} />}
    </>
  );
}
