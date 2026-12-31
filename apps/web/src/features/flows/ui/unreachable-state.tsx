"use client";

import { Button } from "@/shared/ui/button";
import { NETWORK_NAME } from "../copy/network";

export function UnreachableState({ onRetry }: { onRetry: () => void }) {
  return (
    <section role="alert" className="grid justify-items-start gap-5 rounded-panel bg-paper p-6 ring-1 ring-line sm:p-10">
      <div className="grid max-w-xl gap-2">
        <h2 className="text-title">{NETWORK_NAME} did not answer</h2>
        <p className="text-slate">Your flows are safe on the chain. This is usually over in a minute.</p>
      </div>
      <Button variant="secondary" onClick={onRetry}>
        Try again
      </Button>
    </section>
  );
}
