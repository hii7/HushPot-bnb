"use client";

import type { Flow, Run } from "@hushpot/domain";
import { useState } from "react";
import { FLOW_FAILURES, type FailureCopy } from "@/shared/copy/failures";
import { useFlowStore } from "@/shared/stores/flow-store";
import { Button } from "@/shared/ui/button";
import { FailureMessage } from "../ui/failure-message";

export function SettleCard({ flow, run }: { flow: Flow; run: Run }) {
  const settle = useFlowStore((state) => state.settle);
  const [busy, setBusy] = useState(false);
  const [failure, setFailure] = useState<FailureCopy | null>(null);

  async function finish() {
    setBusy(true);
    setFailure(null);
    const result = await settle(flow, run);
    setBusy(false);
    if (!result.ok) setFailure(FLOW_FAILURES[result.error]);
  }

  return (
    <section aria-label="Finish the batch" className="grid gap-4 rounded-panel bg-mist p-5">
      <div className="grid gap-1">
        <h3 className="text-lg">A batch is still open</h3>
        <p className="text-sm text-slate">
          Swap and earn steps settle in batches. Waiting lets others join. If you are alone in a batch, its public total
          is your amount. Finishing takes up to three confirmations, and the result goes to your wallet.
        </p>
      </div>
      <Button variant="secondary" busy={busy} onClick={finish} className="justify-self-start">
        {busy ? "Settling, check your wallet" : "Finish it now"}
      </Button>
      <FailureMessage failure={failure} />
    </section>
  );
}
