"use client";

import type { Flow } from "@hushpot/domain";
import { ConnectionDialog } from "@/features/agent-connection/connection-dialog";
import { Button, ButtonLink } from "@/shared/ui/button";
import { useBuilderStore } from "../builder-store";
import { EMPTY_DRAFT } from "../model/examples";

export function ReadyDialog({ flow, onClose }: { flow: Flow; onClose: () => void }) {
  const reset = useBuilderStore((state) => state.reset);

  function composeAnother() {
    onClose();
    reset(EMPTY_DRAFT);
  }

  return (
    <ConnectionDialog
      flow={flow}
      onClose={onClose}
      footer={
        <>
          <Button variant="secondary" onClick={composeAnother}>
            Compose another
          </Button>
          <ButtonLink data-tour="open-flow" href={`/flows/${flow.id}`} onClick={onClose}>
            Open flow
          </ButtonLink>
        </>
      }
    />
  );
}
