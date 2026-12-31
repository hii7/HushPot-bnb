"use client";

import { PALETTE } from "../model/step-catalog";
import { EXTRA_IDS } from "../nodes/extras";
import { ExtraTile } from "./extra-tile";
import { StepTile } from "./step-tile";
import { usePaletteState } from "./use-palette-state";

export function StepPalette() {
  const { full, published, usage } = usePaletteState();
  return (
    <div className="grid gap-4">
      <ul className="grid gap-3">
        {PALETTE.map((entry) => (
          <li key={entry.kind}>
            <StepTile {...entry} disabled={full || published} />
          </li>
        ))}
        {EXTRA_IDS.map((id) => (
          <li key={id}>
            <ExtraTile id={id} disabled={published} />
          </li>
        ))}
      </ul>
      <p className="text-xs text-slate">{full ? "This flow is full. Remove a step to add another." : usage}</p>
    </div>
  );
}
