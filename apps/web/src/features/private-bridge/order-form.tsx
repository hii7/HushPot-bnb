"use client";

import type { BridgeToken } from "@hushpot/application";
import { useState, type FormEvent } from "react";
import { parseUnits } from "@/shared/lib/token-units";
import { useBridgeStore } from "@/shared/stores/bridge-store";
import { Button } from "@/shared/ui/button";
import { TextField } from "@/shared/ui/field";
import { ACTIVITY_LABELS } from "./copy";
import { TokenPicker } from "./token-picker";

function amountProblem(token: BridgeToken | null, amount: bigint | null): string | undefined {
  if (amount) return undefined;
  return token ? `Enter an amount above zero, with at most ${token.decimals} decimals` : "Enter an amount, such as 0.5";
}

export function OrderForm({ tokens }: { tokens: readonly BridgeToken[] | null }) {
  const { form, quote, activity, edit, requestQuote } = useBridgeStore();
  const [submitted, setSubmitted] = useState(false);
  const { token } = form;
  const amount = parseUnits(form.amount, token?.decimals ?? 0);
  const busy = activity !== null;

  function submit(event: FormEvent) {
    event.preventDefault();
    setSubmitted(true);
    if (!busy && !quote && token && amount) void requestQuote({ token, amount });
  }

  return (
    <form onSubmit={submit} noValidate className="grid gap-4">
      <TokenPicker
        tokens={tokens}
        value={token}
        readOnly={busy}
        error={submitted && !token ? "Choose the token you hold" : undefined}
        onChange={(next) => edit({ token: next })}
      />
      <TextField
        label={token ? `Amount in ${token.symbol}` : "Amount"}
        inputMode="decimal"
        placeholder="0.00"
        value={form.amount}
        readOnly={busy}
        error={submitted ? amountProblem(token, amount) : undefined}
        onChange={(event) => edit({ amount: event.target.value })}
      />
      {!quote && (
        <Button type="submit" size="lg" busy={busy}>
          {activity ? ACTIVITY_LABELS[activity] : "Get a live quote"}
        </Button>
      )}
    </form>
  );
}
