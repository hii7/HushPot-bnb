"use client";

import { MINIMUM_EARN_DEPOSIT } from "@hushpot/application";
import { parseAmount } from "@hushpot/domain";
import { useState, type FormEvent } from "react";
import { BrandLogo } from "@/shared/brand/brand-logo";
import { Button } from "@/shared/ui/button";
import { TextField } from "@/shared/ui/field";
import { EARN_FAILURES } from "@/shared/copy/failures";
import { formatUsdt } from "@/shared/lib/format-usdt";
import { useEarnStore } from "@/shared/stores/earn-store";
import { ACTIVITY_LABELS } from "./copy";

function findProblem(amount: bigint | null, available: bigint): string | undefined {
  if (amount === null) return "Enter an amount, such as 100";
  if (amount < MINIMUM_EARN_DEPOSIT) return EARN_FAILURES["below-minimum"];
  if (amount > available) return EARN_FAILURES["insufficient-balance"];
}

export function DepositForm({ available }: { available: bigint }) {
  const activity = useEarnStore((state) => state.activity);
  const deposit = useEarnStore((state) => state.deposit);
  const [input, setInput] = useState("100");
  const [submitted, setSubmitted] = useState(false);
  const amount = parseAmount(input, "USDC");
  const problem = findProblem(amount, available);

  function submit(event: FormEvent) {
    event.preventDefault();
    setSubmitted(true);
    if (amount !== null && !problem) void deposit(amount);
  }

  return (
    <form onSubmit={submit} noValidate className="grid gap-5">
      <TextField
        label="Deposit"
        inputMode="decimal"
        suffix="USDT"
        leading={<BrandLogo name="usdt" size={22} />}
        value={input}
        readOnly={activity !== null}
        error={submitted ? problem : undefined}
        hint={`You have ${formatUsdt(available)} in the test wallet`}
        onChange={(event) => setInput(event.target.value)}
      />
      <Button type="submit" size="lg" busy={activity !== null}>
        {activity ? ACTIVITY_LABELS[activity] : "Deposit"}
      </Button>
      {activity && (
        <p role="status" className="text-xs text-slate">
          The first deposit on a fresh copy can take a minute.
        </p>
      )}
    </form>
  );
}
