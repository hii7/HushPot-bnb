import type { PublishFailure } from "@hushpot/application";
import { useState } from "react";
import { usePresence } from "@/shared/lib/use-presence";
import { useFlowStore } from "@/shared/stores/flow-store";
import { useNoticeStore } from "@/shared/stores/notice-store";
import { draftToPublish, useBuilderStore } from "./builder-store";
import { EXAMPLE_DRAFT } from "./model/examples";

type PublishingEvents = { onPublished: () => void; onFailed: () => void };

export type Publishing = {
  busy: boolean;
  failure: PublishFailure | null;
  confirm: () => Promise<void>;
  clearFailure: () => void;
};

export function usePublishing({ onPublished, onFailed }: PublishingEvents): Publishing {
  const [busy, setBusy] = useState(false);
  const [failure, setFailure] = useState<PublishFailure | null>(null);

  const present = usePresence();

  function reportFromElsewhere(published: boolean) {
    const { notify } = useNoticeStore.getState();
    if (!published) return notify("The flow was not published. Your draft is still here.", "stop");
    useBuilderStore.getState().reset(EXAMPLE_DRAFT);
    notify("Flow published. Find its URL in Flows.");
  }

  async function confirm() {
    setBusy(true);
    setFailure(null);
    const result = await useFlowStore.getState().publish(draftToPublish(useBuilderStore.getState().draft));
    setBusy(false);
    if (!present.current) return reportFromElsewhere(result.ok);
    if (result.ok) {
      useBuilderStore.getState().markPublished(result.value);
      onPublished();
    } else {
      setFailure(result.error);
      onFailed();
    }
  }

  return { busy, failure, confirm, clearFailure: () => setFailure(null) };
}
