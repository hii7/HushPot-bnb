"use client";

import type { BridgeQuote } from "@hushpot/application";
import { ArrowLineDownIcon } from "@phosphor-icons/react";
import { useBridgeStore } from "@/shared/stores/bridge-store";
import { StatusLabel } from "@/shared/ui/status-label";
import { BridgeRows } from "./bridge-rows";
import { describeOrder, formatPrivate, formatWait } from "./format";
import { ProgressButton } from "./progress-button";

const BEFORE_ARRIVAL =
  "The arrival is simulated with test USDC, making it private is a real transaction on BSC testnet, and your wallet asks you to confirm each step.";

export function QuoteView({ quote }: { quote: BridgeQuote }) {
  const bringIn = useBridgeStore((state) => state.bringIn);
  return (
    <div className="mt-4 grid gap-4 border-t border-line pt-4">
      <header className="flex items-center justify-between gap-2">
        <h3 className="text-sm">{quote.confidential ? "Confidential quote" : "Standard quote"}</h3>
        <StatusLabel tone="ok">Live quote</StatusLabel>
      </header>
      <BridgeRows
        rows={[
          { label: "You send", value: describeOrder(quote.order) },
          { label: "From", value: quote.order.token.chain },
          { label: "Arrives as", value: formatPrivate(quote.arrives) },
          { label: "At least", value: formatPrivate(quote.atLeast) },
          { label: "Takes", value: formatWait(quote.seconds) },
        ]}
      />
      {!quote.confidential && (
        <p className="text-xs text-pretty text-slate">Confidential mode needs a partner key that this site does not have yet.</p>
      )}
      <ProgressButton note={BEFORE_ARRIVAL} icon={<ArrowLineDownIcon size={18} />} onClick={bringIn}>
        Bring it in as cUSDC
      </ProgressButton>
    </div>
  );
}
