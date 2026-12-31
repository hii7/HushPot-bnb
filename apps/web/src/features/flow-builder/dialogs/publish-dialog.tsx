"use client";

import type { PublishFailure } from "@hushpot/application";
import { PUBLISH_FAILURES } from "@/shared/copy/failures";
import { Button } from "@/shared/ui/button";
import { Dialog } from "@/shared/ui/dialog";
import { useBuilderStore } from "../builder-store";
import { FlowMark } from "../toolbar/flow-mark";
import type { Publishing } from "../use-publishing";
import { ApproveFirstRun } from "./approve-first-run";
import { ExportProgress } from "./export-progress";
import { PublishReview } from "./publish-review";

function FailureNotice({ failure }: { failure: PublishFailure }) {
  const { title, nextStep } = PUBLISH_FAILURES[failure];
  return (
    <div
      role="alert"
      ref={(notice) => notice?.scrollIntoView({ block: "center" })}
      className="grid gap-1 rounded-control bg-stop-soft p-4 text-sm"
    >
      <p className="text-stop">{title}</p>
      <p className="text-ink">{nextStep}</p>
    </div>
  );
}

export function PublishDialog({ publishing, onClose }: { publishing: Publishing; onClose: () => void }) {
  const draft = useBuilderStore((state) => state.draft);
  const { busy, stage, failure, approveFirstRun, setApproveFirstRun, confirm } = publishing;

  return (
    <Dialog
      title="Export MCP"
      description="Turns this flow into an MCP server for your agent. Once exported it cannot be edited, only revoked."
      onClose={onClose}
      busy={busy}
      media={<FlowMark />}
      footer={
        <>
          <Button variant="quiet" onClick={onClose} disabled={busy}>
            Keep editing
          </Button>
          <Button data-tour="publish-confirm" onClick={confirm} busy={busy}>
            {busy ? "Exporting" : "Export MCP"}
          </Button>
        </>
      }
    >
      <div className="grid gap-3">
        {failure && <FailureNotice failure={failure} />}
        {busy ? (
          <ExportProgress stage={stage} />
        ) : (
          <>
            <PublishReview draft={draft} />
            <ApproveFirstRun checked={approveFirstRun} onChange={setApproveFirstRun} />
          </>
        )}
      </div>
    </Dialog>
  );
}
