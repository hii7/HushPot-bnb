"use client";

import { MAX_STEPS } from "@hushpot/domain";
import clsx from "clsx";
import { PALETTE } from "../model/step-catalog";
import { EXTRA_IDS } from "../nodes/extras";
import { DraftSwitch } from "./draft-switch";
import { ExtraTile } from "./extra-tile";
import { StepTile } from "./step-tile";
import { usePaletteState } from "./use-palette-state";

const PLACES = Array.from({ length: MAX_STEPS }, (_, place) => place);

export function StepTray() {
  const { full, published, used, usage } = usePaletteState();
  if (published) return null;
  return (
    <aside
      aria-label="Steps"
      data-tour="steps"
      className="mb-4 ml-4 flex w-44 shrink-0 flex-col overflow-y-auto rounded-[0.875rem] border border-rim/13 bg-shell min-[1180px]:w-50"
    >
      <header className="dock-strip sticky top-0 z-10 grid gap-0.5 px-3.5 py-3">
        <div className="flex items-baseline justify-between">
          <h2 className="text-base leading-tight">Steps</h2>
          <p aria-label={usage} className="text-xs text-ink/75">
            {used} of {MAX_STEPS}
          </p>
        </div>
        <p className="text-xs text-ink/75">{full ? "Remove one to add another" : "Drag in, or click"}</p>
      </header>
      <ul className="grid grid-cols-1 gap-2.5 p-2 min-[1180px]:p-3">
        {PALETTE.map((entry) => (
          <li key={entry.kind}>
            <StepTile {...entry} disabled={full} />
          </li>
        ))}
        {EXTRA_IDS.map((id) => (
          <li key={id}>
            <ExtraTile id={id} />
          </li>
        ))}
      </ul>
      <footer className="mt-auto grid gap-2.5 p-2 min-[1180px]:p-3">
        <span aria-hidden="true" className="flex gap-1">
          {PLACES.map((place) => (
            <span key={place} className={clsx("h-1.5 flex-1 rounded-full", place < used ? "bg-ink" : "bg-rim/12")} />
          ))}
        </span>
        <DraftSwitch className="h-10! w-full px-2! text-sm!" />
      </footer>
    </aside>
  );
}
