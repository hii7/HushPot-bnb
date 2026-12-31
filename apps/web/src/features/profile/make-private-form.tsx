"use client";

import { formatAmount } from "@hushpot/domain";
import { WarningCircleIcon } from "@phosphor-icons/react";
import { useState, type FormEvent } from "react";
import { FUND_FAILURES } from "@/shared/copy/failures";
import { useNoticeStore } from "@/shared/stores/notice-store";
import { useWalletStore } from "@/shared/stores/wallet-store";
import { Button } from "@/shared/ui/button";
import { TextField } from "@/shared/ui/field";
import { reviewAmount } from "./review-amount";
import { useFaucet } from "./use-faucet";

type MakePrivateFormProps = {
  onStart: () => void;
  onConverted: (amount: bigint) => void;
};

export function MakePrivateForm({ onStart, onConverted }: MakePrivateFormProps) {
  const available = useWalletStore((state) => state.balances?.publicUsdc ?? null);
  const makePrivate = useWalletStore((state) => state.makePrivate);
  const notify = useNoticeStore((state) => state.notify);
  const faucet = useFaucet();
  const [input, setInput] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [encrypting, setEncrypting] = useState(false);

  const review = available === null ? null : reviewAmount(input, available);
  const problem = encrypting || !review || review.status === "ready" ? null : review;
  const insufficient = problem?.status === "insufficient";
  const message = submitted || insufficient ? problem?.message : undefined;

  function changeInput(value: string) {
    setInput(value);
    setSubmitted(false);
  }

  async function submit(event: FormEvent) {
    event.preventDefault();
    setSubmitted(true);
    if (review?.status !== "ready") return;

    setEncrypting(true);
    onStart();
    const result = await makePrivate(review.amount);
    setEncrypting(false);
    if (!result.ok) return notify(FUND_FAILURES[result.error].title, "stop");
    changeInput("");
    onConverted(review.amount);
    notify(`${formatAmount(review.amount, "USDC")} USDC is now private`);
  }

  return (
    <form data-tour="make-private" onSubmit={submit} noValidate className="grid gap-4">
      <div className="flex items-start gap-2">
        <div className="min-w-0 flex-1">
          <TextField
            label="Make test USDC private"
            inputMode="decimal"
            placeholder="0.00"
            suffix="USDC"
            value={input}
            error={message}
            readOnly={encrypting}
            onChange={(event) => changeInput(event.target.value)}
          />
        </div>
        <Button
          variant="secondary"
          className="mt-[1.6875rem]"
          disabled={!available || encrypting}
          onClick={() => changeInput(formatAmount(available ?? 0n, "USDC"))}
        >
          Use all
        </Button>
      </div>
      {insufficient && (
        <Button variant="secondary" busy={faucet.claiming} disabled={faucet.disabled} onClick={faucet.claim}>
          {faucet.label}
        </Button>
      )}
      <p className="flex gap-2 text-sm text-pretty text-slate">
        <WarningCircleIcon size={18} aria-hidden="true" className="mt-px shrink-0 text-warn" />
        This amount is public. Convert more than one payroll adds up to, or people can guess the total.
      </p>
      <Button type="submit" size="lg" busy={encrypting} disabled={available === null || encrypting}>
        {encrypting ? "Confirm in your wallet" : "Make private"}
      </Button>
    </form>
  );
}
