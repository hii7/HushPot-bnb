"use client";

import { ShieldCheckIcon } from "@phosphor-icons/react";
import { Button } from "@/shared/ui/button";
import { Dialog } from "@/shared/ui/dialog";
import { useBuilderStore } from "../builder-store";
import { describeGuardrails } from "../model/guardrails";
import { previewDraft } from "../model/preview";
import { useRehearsal } from "../use-rehearsal";
import { RehearsalResult } from "./rehearsal-result";
import { TransactionPreview } from "./transaction-preview";

type SimulationDialogProps = { onExport: () => void; onClose: () => void };

export function SimulationDialog({ onExport, onClose }: SimulationDialogProps) {
  const draft = useBuilderStore((state) => state.draft);
  const startPreview = useBuilderStore((state) => state.startPreview);
  const rehearsal = useRehearsal();

  function playOnCanvas() {
    const preview = previewDraft(draft, Date.now());
    onClose();
    if (preview) startPreview(preview);
  }

  return (
    <Dialog
      title="Dry run and guardrails"
      description="A real test against the contract. Nothing is published and no money moves."
      onClose={onClose}
      className="w-[min(56rem,calc(100vw-2rem))]!"
      footer={
        <>
          <Button variant="quiet" onClick={playOnCanvas}>
            Play on canvas
          </Button>
          <Button onClick={onExport}>Export MCP</Button>
        </>
      }
    >
      <div className="grid gap-6 md:grid-cols-2 md:gap-8">
        <section aria-labelledby="transaction-preview" className="grid content-start gap-3">
          <h3 id="transaction-preview" className="text-sm text-slate">
            Transaction preview
          </h3>
          <TransactionPreview draft={draft} />
          <RehearsalResult rehearsal={rehearsal} />
        </section>
        <section aria-labelledby="guardrails" className="grid content-start gap-3">
          <h3 id="guardrails" className="text-sm text-slate">
            Guardrails, always on
          </h3>
          <ul className="grid gap-2">
            {describeGuardrails(draft).map((rule) => (
              <li key={rule} className="flex min-h-12 items-center justify-between gap-3 rounded-control px-4 py-2.5 text-sm ring-1 ring-line">
                {rule}
                <ShieldCheckIcon size={20} weight="fill" aria-hidden="true" className="shrink-0 text-ok" />
              </li>
            ))}
          </ul>
          <p className="rounded-control bg-seal-soft px-4 py-3 text-sm">
            The contract enforces these, not the AI. The MCP server holds no wallet key and returns an unsigned transaction.
          </p>
        </section>
      </div>
    </Dialog>
  );
}
