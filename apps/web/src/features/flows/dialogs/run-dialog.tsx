"use client";

import { useRouter } from "next/navigation";
import { startTransition, useState, type FormEvent } from "react";
import { usePresence } from "@/shared/lib/use-presence";
import { useFlowStore } from "@/shared/stores/flow-store";
import { useNoticeStore } from "@/shared/stores/notice-store";
import { Button } from "@/shared/ui/button";
import { Dialog } from "@/shared/ui/dialog";
import type { FlowDialogProps } from "../detail/flow-dialogs";
import { RUN_FAILURES, type FailureCopy } from "@/shared/copy/failures";
import { FailureMessage } from "../ui/failure-message";
import { RecipientTest } from "./recipient-test";
import { NO_ERRORS, readRunForm, type RunForm } from "./run-form";
import { RunProgress } from "./run-progress";
import { RunStepField } from "./run-step-field";

const FORM_ID = "run-flow";

export function RunDialog({ flow, onClose }: FlowDialogProps) {
  const router = useRouter();
  const run = useFlowStore((state) => state.run);
  const notify = useNoticeStore((state) => state.notify);
  const [form, setForm] = useState<RunForm>({ amounts: {}, redirect: null });
  const [errors, setErrors] = useState(NO_ERRORS);
  const [failure, setFailure] = useState<FailureCopy | null>(null);
  const [busy, setBusy] = useState(false);
  const present = usePresence();
  const firstCapped = flow.steps.find((step) => step.rule === "capped")?.id;

  function change(next: Partial<RunForm>) {
    setForm({ ...form, ...next });
    setErrors(NO_ERRORS);
    setFailure(null);
  }

  async function submit(event: FormEvent) {
    event.preventDefault();
    const reading = readRunForm(flow.steps, form);
    if ("errors" in reading) return setErrors(reading.errors);

    setFailure(null);
    setBusy(true);
    const result = await run(flow, reading.inputs);
    if (!present.current) {
      if (result.ok) notify(`${flow.name} ran. Its receipt is on the flow page.`);
      else notify(RUN_FAILURES[result.error].title, "stop");
      return;
    }
    if (result.ok) {
      return startTransition(() => {
        router.push(`/flows/${flow.id}/runs/${result.value}`);
        onClose();
      });
    }

    setBusy(false);
    setFailure(RUN_FAILURES[result.error]);
  }

  return (
    <Dialog
      title={`Run ${flow.name}`}
      description="Fixed amounts stay as you set them. This uses up your approval for one run."
      onClose={onClose}
      busy={busy}
      footer={
        <>
          <Button variant="quiet" onClick={onClose} disabled={busy}>
            Cancel
          </Button>
          <Button data-tour="run-confirm" type="submit" form={FORM_ID} busy={busy}>
            {busy ? "Encrypting" : "Run now"}
          </Button>
        </>
      }
    >
      <form data-tour="run-form" id={FORM_ID} onSubmit={submit} noValidate className="grid gap-4 pt-1">
        <fieldset disabled={busy} className="min-w-0">
          <legend className="sr-only">Amounts and recipients</legend>
          <ol className="grid gap-2">
            {flow.steps.map((step) => (
              <RunStepField
                key={step.id}
                step={step}
                focused={step.id === firstCapped}
                value={form.amounts[step.id] ?? ""}
                error={errors.amounts[step.id]}
                onChange={(value) => change({ amounts: { ...form.amounts, [step.id]: value } })}
              />
            ))}
          </ol>
          <RecipientTest
            steps={flow.steps}
            redirect={form.redirect}
            error={errors.address}
            rejected={failure === RUN_FAILURES["wrong-recipient"]}
            onChange={(redirect) => change({ redirect })}
          />
        </fieldset>
        <RunProgress busy={busy} />
        <FailureMessage failure={failure} />
      </form>
    </Dialog>
  );
}
