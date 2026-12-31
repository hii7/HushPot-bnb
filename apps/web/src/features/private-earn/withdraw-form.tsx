"use client";

import { isAddress } from "@hushpot/domain";
import { useState, type FormEvent } from "react";
import { Button } from "@/shared/ui/button";
import { TextField } from "@/shared/ui/field";
import { ACTIVITY_LABELS } from "./copy";
import type { PrivateEarnDesk } from "./use-private-earn";

export function WithdrawForm({ activity, withdraw, newWallet }: Pick<PrivateEarnDesk, "activity" | "withdraw" | "newWallet">) {
  const [recipient, setRecipient] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const withdrawing = activity === "proving" || activity === "sending";

  function submit(event: FormEvent) {
    event.preventDefault();
    setSubmitted(true);
    if (isAddress(recipient)) void withdraw(recipient);
  }

  return (
    <form onSubmit={submit} noValidate className="grid gap-4 border-t border-line pt-5">
      <div className="flex items-start gap-2">
        <div className="min-w-0 flex-1">
          <TextField
            label="Withdraw to"
            placeholder="0x…"
            className="font-mono"
            value={recipient}
            readOnly={activity !== null}
            error={submitted && !isAddress(recipient) ? "Enter a wallet address" : undefined}
            hint="A relayer sends it, so your deposit wallet never appears."
            onChange={(event) => setRecipient(event.target.value.trim())}
          />
        </div>
        <Button
          variant="secondary"
          className="mt-[1.6875rem]"
          disabled={activity !== null}
          onClick={async () => setRecipient(await newWallet())}
        >
          New wallet
        </Button>
      </div>
      <Button type="submit" size="lg" busy={activity !== null}>
        {withdrawing ? ACTIVITY_LABELS[activity] : "Withdraw all"}
      </Button>
    </form>
  );
}
