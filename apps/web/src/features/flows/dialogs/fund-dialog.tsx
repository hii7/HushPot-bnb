"use client";

import { formatAmount, parseAmount, potShortfall } from "@hushpot/domain";
import { useState, type FormEvent } from "react";
import { usePresence } from "@/shared/lib/use-presence";
import { useFlowStore } from "@/shared/stores/flow-store";
import { useNoticeStore } from "@/shared/stores/notice-store";
import { Button, ButtonLink } from "@/shared/ui/button";
import { Dialog } from "@/shared/ui/dialog";
import { TextField } from "@/shared/ui/field";
import type { FlowDialogProps } from "../detail/flow-dialogs";
import { FUND_FAILURES, type FailureCopy } from "@/shared/copy/failures";
import { FailureMessage } from "../ui/failure-message";
import { RouteStrip } from "../ui/route-strip";
import { BALANCE_END, potEnd } from "./route-ends";

const FORM_ID = "fund-flow";

export function FundDialog({ flow, onClose }: FlowDialogProps) {
  const fund = useFlowStore((state) => state.fund);
  const notify = useNoticeStore((state) => state.notify);
  const [input, setInput] = useState("");
  const [error, setError] = useState<string>();
  const [failure, setFailure] = useState<FailureCopy | null>(null);
  const [busy, setBusy] = useState(false);
  const present = usePresence();
  const shortfall = potShortfall(flow);

  function change(value: string) {
    setInput(value);
    setError(undefined);
    setFailure(null);
  }

  async function submit(event: FormEvent) {
    event.preventDefault();
    const amount = parseAmount(input, "cUSDC");
    if (!amount) return setError("Enter an amount above 0, like 500 or 1,250.50");
    setBusy(true);
    const result = await fund(flow.id, amount);
    setBusy(false);
    if (!result.ok) {
      setFailure(FUND_FAILURES[result.error]);
      if (!present.current) notify(FUND_FAILURES[result.error].title, "stop");
      return;
    }
    notify("Money added to the pot");
    onClose();
  }

  return (
    <Dialog
      title="Add money to the pot"
      description="It moves from your private balance, and the amount stays encrypted."
      onClose={onClose}
      busy={busy}
      footer={
        <>
          <Button variant="quiet" onClick={onClose} disabled={busy}>
            Cancel
          </Button>
          <Button type="submit" form={FORM_ID} busy={busy}>
            {busy ? "Encrypting" : "Add money"}
          </Button>
        </>
      }
    >
      <form id={FORM_ID} onSubmit={submit} noValidate className="grid gap-4 pt-1">
        <RouteStrip from={BALANCE_END} to={potEnd(flow)} />
        <TextField
          label="Amount"
          suffix="cUSDC"
          inputMode="decimal"
          value={input}
          onChange={(event) => change(event.target.value)}
          error={error}
          data-autofocus
        />
        {shortfall !== null && shortfall > 0n && (
          <Button
            variant="secondary"
            className="justify-self-start"
            onClick={() => change(formatAmount(shortfall, "cUSDC"))}
          >
            Fill in what is missing
          </Button>
        )}
        <FailureMessage failure={failure} />
        {failure && (
          <ButtonLink href="/profile" variant="secondary" className="justify-self-start" onClick={onClose}>
            Go to your profile
          </ButtonLink>
        )}
      </form>
    </Dialog>
  );
}
