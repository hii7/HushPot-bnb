"use client";

import { useState } from "react";
import { useFlowStore } from "@/shared/stores/flow-store";
import { Button } from "@/shared/ui/button";

export function OpenStrategies({ flowIds }: { flowIds: readonly number[] }) {
  const openStrategies = useFlowStore((state) => state.openStrategies);
  const [busy, setBusy] = useState(false);

  async function open() {
    setBusy(true);
    await openStrategies(flowIds);
    setBusy(false);
  }

  return (
    <Button variant="secondary" busy={busy} onClick={open}>
      {busy ? "Check your wallet" : "Open with your wallet"}
    </Button>
  );
}
