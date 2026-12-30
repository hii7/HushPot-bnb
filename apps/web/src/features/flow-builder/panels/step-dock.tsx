"use client";

import type { StepKind } from "@hushpot/domain";
import type { DragEvent } from "react";
import { StepLogo } from "@/shared/brand/brand-logo";
import { useBuilderStore } from "../builder-store";
import { PALETTE } from "../model/step-catalog";
import { DraftSwitch } from "./draft-switch";
import { usePaletteState } from "./use-palette-state";

export const STEP_DRAG_TYPE = "application/x-hushpot-step";

function carryStep(event: DragEvent, kind: StepKind) {
  event.dataTransfer.setData(STEP_DRAG_TYPE, kind);
  event.dataTransfer.effectAllowed = "copy";
}

function DockStep({ kind, title, purpose, disabled }: (typeof PALETTE)[number] & { disabled: boolean }) {
  const addStep = useBuilderStore((state) => state.addStep);
  return (
    <button
      type="button"
      aria-label={`Add ${title}: ${purpose}`}
      title={purpose}
      draggable={!disabled}
      disabled={disabled}
      onDragStart={(event) => carryStep(event, kind)}
      onClick={() => addStep(kind)}
      className="flex h-10 items-center gap-2 rounded-control pr-3 pl-2 text-sm text-ink transition-colors *:pointer-events-none enabled:cursor-grab enabled:hover:bg-well enabled:active:cursor-grabbing disabled:opacity-45"
    >
      <StepLogo kind={kind} size={22} />
      <span>{title}</span>
    </button>
  );
}

export function StepDock() {
  const { full, published, usage } = usePaletteState();
  if (published) return null;
  return (
    <aside
      aria-label="Steps"
      className="absolute bottom-4 left-1/2 z-10 -translate-x-1/2 rounded-[0.875rem] border border-rim/13 bg-shell shadow-float"
    >
      <p className="dock-strip flex items-center justify-between gap-6 rounded-t-[inherit] px-3.5 py-2 text-xs">
        <span>{full ? "Remove a step to add another" : "Drag a step in, or click to add"}</span>
        <span className="text-ink/75">{usage}</span>
      </p>
      <div className="flex items-center gap-1 p-1.5">
        {PALETTE.map((entry) => (
          <DockStep key={entry.kind} {...entry} disabled={full} />
        ))}
        <span aria-hidden="true" className="mx-1.5 h-6 w-px bg-line-strong" />
        <DraftSwitch variant="quiet" className="h-10! px-3!" />
      </div>
    </aside>
  );
}
