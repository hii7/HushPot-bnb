"use client";

import { BrandLogo } from "@/shared/brand/brand-logo";
import { NavyBackdrop } from "@/shared/brand/navy-backdrop";
import { Button, ButtonLink } from "@/shared/ui/button";
import { useBuilderStore } from "../builder-store";
import { EMPTY_DRAFT } from "../model/examples";
import { AgentLogos } from "../nodes/emblems";

export function PublishedPanel({ flowId }: { flowId: number }) {
  const reset = useBuilderStore((state) => state.reset);
  return (
    <div className="grid gap-4">
      <div className="relative isolate grid gap-10 overflow-hidden rounded-panel p-4 text-white">
        <NavyBackdrop />
        <span className="flex items-center justify-between">
          <BrandLogo name="mcp" size={36} />
          <AgentLogos size={24} />
        </span>
        <span className="font-mono text-sm">/api/mcp/{flowId}/…</span>
      </div>
      <p className="text-sm text-slate">
        The strategy and its amounts are stored encrypted. Your agent needs your approval before each run.
      </p>
      <div className="grid gap-2">
        <ButtonLink variant="secondary" href={`/flows/${flowId}`}>
          Open flow
        </ButtonLink>
        <Button variant="quiet" onClick={() => reset(EMPTY_DRAFT)}>
          Compose another
        </Button>
      </div>
    </div>
  );
}
