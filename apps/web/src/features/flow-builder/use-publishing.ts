import type { PublishFailure, PublishStage } from "@hushpot/application";
import { useState } from "react";
import { usePresence } from "@/shared/lib/use-presence";
import { useFlowStore } from "@/shared/stores/flow-store";
import { useNoticeStore } from "@/shared/stores/notice-store";
import { draftToPublish, useBuilderStore } from "./builder-store";
import { STARTER_DRAFT } from "./model/examples";

type PublishingEvents = { onPublished: () => void; onFailed: () => void };

export type Publishing = {
  busy: boolean;
  stage: PublishStage | null;
  failure: PublishFailure | null;
  approveFirstRun: boolean;
  setApproveFirstRun: (approve: boolean) => void;
  confirm: () => Promise<void>;
  clearFailure: () => void;
};

export function usePublishing({ onPublished, onFailed }: PublishingEvents): Publishing {
  const [busy, setBusy] = useState(false);
  const [stage, setStage] = useState<PublishStage | null>(null);
  const [failure, setFailure] = useState<PublishFailure | null>(null);

  const [approveFirstRun, setApproveFirstRun] = useState(false);

  const present = usePresence();

  function reportFromElsewhere(published: boolean) {
    const { notify } = useNoticeStore.getState();
    if (!published) return notify("The flow was not published. Your draft is still here.", "stop");
    useBuilderStore.getState().reset(STARTER_DRAFT);
    notify("Flow published. Find its URL in Flows.");
  }

  async function confirm() {
    setBusy(true);
    setFailure(null);
    const draft = draftToPublish(useBuilderStore.getState().draft);
    const result = await useFlowStore.getState().publish(draft, approveFirstRun, setStage);
    setBusy(false);
    setStage(null);
    if (result.ok && !result.value.funding.ok) {
      useNoticeStore.getState().notify("Published, but the pot is still empty. Add money from the flow page.", "stop");
    }
    if (!present.current) return reportFromElsewhere(result.ok);
    if (result.ok) {
      const flow = useFlowStore.getState().found[result.value.flowId];
      if (flow) useBuilderStore.getState().markPublished(flow);
      onPublished();
    } else {
      setFailure(result.error);
      onFailed();
    }
  }

  return { busy, stage, failure, approveFirstRun, setApproveFirstRun, confirm, clearFailure: () => setFailure(null) };
}
