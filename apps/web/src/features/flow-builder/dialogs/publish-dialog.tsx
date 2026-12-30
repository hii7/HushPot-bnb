"use client";

import type { PublishFailure } from "@hushpot/application";
import type { ReactNode } from "react";
import { Button, ButtonLink } from "@/shared/ui/button";
import { Dialog } from "@/shared/ui/dialog";
import { useBuilderStore } from "../builder-store";
import { FlowMark } from "../toolbar/flow-mark";
import type { Publishing } from "../use-publishing";
import { PublishReview } from "./publish-review";

const FAILURES: Record<PublishFailure, { message: string; action: (onClose: () => void) => ReactNode }> = {
  "insufficient-balance": {
    message: "Your private balance does not cover this pot. Nothing was published.",
    action: (onClose) => (
      <ButtonLink href="/funds" variant="secondary" size="sm" className="h-10!" onClick={onClose}>
        Add private funds
      </ButtonLink>
    ),
  },
  "invalid-draft": {
    message: "Something in this flow still needs fixing. Nothing was published.",
    action: (onClose) => (
      <Button variant="secondary" size="sm" className="h-10!" onClick={onClose}>
        Go back and fix it
      </Button>
    ),
  },
};

function FailureNotice({ failure, onClose }: { failure: PublishFailure; onClose: () => void }) {
  const { message, action } = FAILURES[failure];
  return (
    <div
      role="alert"
      ref={(notice) => notice?.scrollIntoView({ block: "center" })}
      className="grid justify-items-start gap-3 rounded-control bg-stop-soft p-4 text-sm text-stop"
    >
      {message}
      {action(onClose)}
    </div>
  );
}

export function PublishDialog({ publishing, onClose }: { publishing: Publishing; onClose: () => void }) {
  const draft = useBuilderStore((state) => state.draft);
  const { busy, failure, confirm } = publishing;

  return (
    <Dialog
      title={`Publish ${draft.name.trim()}`}
      description="Check it once more. A published flow cannot be edited, only revoked."
      onClose={onClose}
      busy={busy}
      media={<FlowMark />}
      footer={
        <>
          <Button variant="quiet" onClick={onClose} disabled={busy}>
            Keep editing
          </Button>
          <Button onClick={confirm} busy={busy}>
            <span aria-live="polite">{busy ? "Encrypting amounts" : "Publish flow"}</span>
          </Button>
        </>
      }
    >
      <div className="grid gap-3">
        {failure && <FailureNotice failure={failure} onClose={onClose} />}
        <PublishReview draft={draft} />
      </div>
    </Dialog>
  );
}
