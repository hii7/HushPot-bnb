"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { TokenLogo } from "@/shared/brand/token-logo";
import { BRIDGE_FAILURES } from "@/shared/copy/failures";
import { useBridgeStore } from "@/shared/stores/bridge-store";
import { Button } from "@/shared/ui/button";
import { StatusLabel } from "@/shared/ui/status-label";
import { ArrivalView } from "./arrival-view";
import { OrderForm } from "./order-form";
import { QuoteView } from "./quote-view";

export function BridgeDesk({ onward }: { onward: ReactNode }) {
  const { tokens, tokensFailed, quote, arrival, loadTokens } = useBridgeStore();
  const result = useRef<HTMLDivElement>(null);

  useEffect(() => void loadTokens(), [loadTokens]);

  useEffect(() => {
    if (quote || arrival) result.current?.scrollIntoView({ block: "nearest" });
  }, [quote, arrival]);

  return (
    <section className="grid rounded-panel border border-rim/6 bg-well p-4">
      <header className="mb-4 flex min-h-7 flex-wrap items-center justify-between gap-2">
        <span className="flex items-center gap-2 text-sm whitespace-nowrap">
          <TokenLogo token="cUSDC" size={22} />
          Into cUSDC
        </span>
        <StatusLabel tone="warn">Simulated arrival</StatusLabel>
      </header>
      {!arrival && tokensFailed && (
        <div role="alert" className="grid gap-4">
          <p className="text-sm text-pretty">{BRIDGE_FAILURES["no-tokens"]}.</p>
          <Button size="lg" onClick={loadTokens}>
            Try again
          </Button>
        </div>
      )}
      {!arrival && !tokensFailed && <OrderForm tokens={tokens} />}
      <div ref={result} aria-live="polite" className="scroll-mt-32 scroll-mb-4">
        {arrival ? <ArrivalView arrival={arrival} onward={onward} /> : quote && <QuoteView quote={quote} />}
      </div>
    </section>
  );
}
