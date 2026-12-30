"use client";

import type { Flow } from "@hushpot/domain";
import { ConnectionDetails } from "@/features/agent-connection/connection-details";
import { NavyBackdrop } from "@/shared/brand/navy-backdrop";
import { formatDate } from "@/shared/lib/format-date";
import { Button, ButtonLink } from "@/shared/ui/button";
import { Dialog } from "@/shared/ui/dialog";
import { useBuilderStore } from "../builder-store";
import { EMPTY_DRAFT } from "../model/examples";
import { ConnectionHero } from "./connection-hero";

function summarise({ name, steps, expiresAt }: Flow): string {
  const count = steps.length === 1 ? "1 step" : `${steps.length} steps`;
  return `${name}: ${count}, locked recipients and limits, your approval before each run, valid until ${formatDate(expiresAt)}.`;
}

export function ReadyDialog({ flow, onClose }: { flow: Flow; onClose: () => void }) {
  const reset = useBuilderStore((state) => state.reset);

  function composeAnother() {
    onClose();
    reset(EMPTY_DRAFT);
  }

  return (
    <Dialog
      title="MCP server ready"
      description={summarise(flow)}
      onClose={onClose}
      media={<ConnectionHero />}
      backdrop={<NavyBackdrop />}
      footer={
        <>
          <Button variant="secondary" onClick={composeAnother}>
            Compose another
          </Button>
          <ButtonLink href={`/flows/${flow.id}`} onClick={onClose}>Open flow</ButtonLink>
        </>
      }
    >
      <ConnectionDetails flowId={flow.id} />
    </Dialog>
  );
}
