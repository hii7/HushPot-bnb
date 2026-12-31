import type { PublishFailure } from "@hushpot/application";
import { useEffect, useState } from "react";
import { useFlowStore } from "@/shared/stores/flow-store";
import { useWalletStore } from "@/shared/stores/wallet-store";
import { draftToPublish, useBuilderStore } from "./builder-store";

export type Rehearsal =
  | { status: "offline" | "running" }
  | { status: "passed"; fee: bigint }
  | { status: "failed"; failure: PublishFailure };

export function useRehearsal(): Rehearsal {
  const draft = useBuilderStore((state) => state.draft);
  const connected = useWalletStore((state) => state.status === "ready");
  const rehearse = useFlowStore((state) => state.rehearse);
  const [outcome, setOutcome] = useState<Rehearsal>({ status: "running" });

  useEffect(() => {
    if (!connected) return;
    let current = true;
    void rehearse(draftToPublish(draft)).then((result) => {
      if (current) setOutcome(result.ok ? { status: "passed", fee: result.value } : { status: "failed", failure: result.error });
    });
    return () => {
      current = false;
    };
  }, [connected, draft, rehearse]);

  return connected ? outcome : { status: "offline" };
}
