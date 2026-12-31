"use client";

import type { Flow } from "@hushpot/domain";
import { CheckCircleIcon } from "@phosphor-icons/react";
import type { ReactNode } from "react";
import { NavyBackdrop } from "@/shared/brand/navy-backdrop";
import { Dialog } from "@/shared/ui/dialog";
import { ConnectionDetails } from "./connection-details";
import { ConnectionHero } from "./connection-hero";

type ConnectionDialogProps = {
  flow: Flow;
  onClose: () => void;
  footer: ReactNode;
};

export function ConnectionDialog({ flow, onClose, footer }: ConnectionDialogProps) {
  return (
    <Dialog
      title="MCP server ready"
      description="Copy the URL below into Claude Code, Cursor or another MCP client. It is not a page to open in a browser."
      onClose={onClose}
      media={<ConnectionHero />}
      backdrop={<NavyBackdrop />}
      footer={footer}
    >
      <div className="grid gap-6">
        <p className="flex items-center gap-2.5 text-ok">
          <CheckCircleIcon size={22} weight="fill" aria-hidden="true" />
          Published on BSC testnet as flow {flow.id}
        </p>
        <ConnectionDetails flow={flow} />
      </div>
    </Dialog>
  );
}
