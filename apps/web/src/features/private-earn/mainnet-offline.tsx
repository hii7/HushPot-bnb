"use client";

import { Button } from "@/shared/ui/button";
import { CopyButton } from "@/shared/ui/copy-button";

const START_COMMAND = "pnpm mainnet:simulate";

export function MainnetOffline({ busy, onRetry }: { busy: boolean; onRetry: () => void }) {
  return (
    <div role="status" className="grid gap-4">
      <h3 className="text-base">The simulated mainnet is not running</h3>
      <p className="text-sm text-slate">Start it in the HushPot folder, then try again.</p>
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-control bg-mist py-1.5 pr-1.5 pl-3.5">
        <code className="font-mono text-xs">{START_COMMAND}</code>
        <CopyButton text={START_COMMAND} label="Copy command" />
      </div>
      <Button size="lg" busy={busy} onClick={onRetry}>
        Try again
      </Button>
    </div>
  );
}
