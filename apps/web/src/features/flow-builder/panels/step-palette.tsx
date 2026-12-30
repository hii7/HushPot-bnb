"use client";

import { PlusIcon } from "@phosphor-icons/react";
import { StepLogo } from "@/shared/brand/brand-logo";
import { useBuilderStore } from "../builder-store";
import { PALETTE } from "../model/step-catalog";
import { usePaletteState } from "./use-palette-state";

function PaletteCard({ kind, title, purpose, sample, disabled }: (typeof PALETTE)[number] & { disabled: boolean }) {
  const addStep = useBuilderStore((state) => state.addStep);
  return (
    <button
      type="button"
      aria-label={`Add ${title}: ${purpose}`}
      disabled={disabled}
      onClick={() => addStep(kind)}
      className="flex w-full items-center gap-3 rounded-panel border border-rim/8 bg-shell p-3 text-left transition-colors enabled:hover:bg-well disabled:opacity-50"
    >
      <StepLogo kind={kind} size={36} />
      <span className="grid min-w-0 flex-1">
        <span className="flex items-center gap-2 text-sm">
          {title}
          {sample}
        </span>
        <span className="truncate text-xs text-slate">{purpose}</span>
      </span>
      <PlusIcon size={16} className="mr-1 text-slate" />
    </button>
  );
}

export function StepPalette() {
  const { full, published, usage } = usePaletteState();
  return (
    <div className="grid gap-4">
      <ul className="grid gap-2.5">
        {PALETTE.map((entry) => (
          <li key={entry.kind}>
            <PaletteCard {...entry} disabled={full || published} />
          </li>
        ))}
      </ul>
      <p className="text-xs text-slate">{full ? "This flow is full. Remove a step to add another." : usage}</p>
    </div>
  );
}
