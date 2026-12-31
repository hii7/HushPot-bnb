"use client";

import { isAddress } from "@hushpot/domain";
import { useState, type FormEvent } from "react";
import { Button } from "@/shared/ui/button";
import { TextField } from "@/shared/ui/field";
import { useEarnStore } from "@/shared/stores/earn-store";
import { ACTIVITY_LABELS } from "./copy";

export function WithdrawForm() {
  const activity = useEarnStore((state) => state.activity);
  const withdraw = useEarnStore((state) => state.withdraw);
  const newWallet = useEarnStore((state) => state.newWallet);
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
      <Button variant="secondary" disabled={activity !== null} onClick={async () => setRecipient(await newWallet())}>
        Use a new wallet
      </Button>
      <Button type="submit" size="lg" busy={activity !== null}>
        {withdrawing ? ACTIVITY_LABELS[activity] : "Withdraw all"}
      </Button>
    </form>
  );
}
