"use client";

import { formatAmount, maximumSpend } from "@hushpot/domain";
import { useReveal } from "@/shared/lib/use-reveal";
import { useWalletStore } from "@/shared/stores/wallet-store";
import { SealedAmount } from "@/shared/ui/sealed-amount";
import { useBuilderStore } from "../builder-store";
import { isOverdrawn } from "../model/issue-copy";
import { AmountField } from "./amount-field";
import { InlineAction } from "./inline-action";

export function PotField() {
  const draft = useBuilderStore((state) => state.draft);
  const editDraft = useBuilderStore((state) => state.editDraft);
  const available = useWalletStore((state) => state.balances?.privateUsdc ?? null);
  const openBalance = useWalletStore((state) => state.openBalance);
  const connected = useWalletStore((state) => state.status === "ready");
  const { revealed, opening, reveal } = useReveal(openBalance);
  const { pot } = draft;
  const maximum = maximumSpend(draft);
  const belowOneRun = maximum > 0n && pot < maximum;
  return (
    <div className="grid gap-2">
      <AmountField
        label="Pot"
        value={pot}
        onChange={(amount) => editDraft({ pot: amount })}
        error={isOverdrawn(draft, available) ? "This is more than your private balance" : undefined}
        hint={belowOneRun ? `One full run can spend ${formatAmount(maximum, "cUSDC")} cUSDC.` : undefined}
      />
      <div className="flex min-h-10 items-center justify-between gap-3 text-xs text-slate">
        <span className="flex items-baseline gap-1.5">
          Private balance
          <SealedAmount value={revealed ? available : null} seed="available" className="text-ink" />
        </span>
        {connected && (
          <InlineAction pressed={revealed} onClick={() => void reveal(!revealed)}>
            {opening ? "Opening" : revealed ? "Hide" : "Reveal"}
          </InlineAction>
        )}
      </div>
      {belowOneRun && (
        <InlineAction onClick={() => editDraft({ pot: maximum })}>Fill the pot for one full run</InlineAction>
      )}
    </div>
  );
}
