"use client";

import type { DragEvent } from "react";
import { StepLogo } from "@/shared/brand/brand-logo";
import { BRANDS, STEP_BRANDS } from "@/shared/brand/brands";
import { useBuilderStore } from "../builder-store";
import type { PALETTE } from "../model/step-catalog";
import { TileFace } from "./tile-face";

export const STEP_DRAG_TYPE = "application/x-hushpot-step";

type StepTileProps = (typeof PALETTE)[number] & { disabled: boolean };

export function StepTile({ kind, title, purpose, yields, disabled }: StepTileProps) {
  const addStep = useBuilderStore((state) => state.addStep);
  const { privacy, accent } = STEP_BRANDS[kind];

  function carry(event: DragEvent) {
    event.dataTransfer.setData(STEP_DRAG_TYPE, kind);
    event.dataTransfer.effectAllowed = "copy";
  }

  return (
    <button
      type="button"
      aria-label={`Add ${title}: ${purpose}, private with ${BRANDS[privacy].label}`}
      title={purpose}
      draggable={!disabled}
      disabled={disabled}
      onDragStart={carry}
      onClick={() => addStep(kind)}
      className="block w-full rounded-[0.875rem] text-left transition-shadow duration-200 *:pointer-events-none enabled:cursor-grab enabled:hover:shadow-float enabled:active:cursor-grabbing disabled:opacity-45"
    >
      <TileFace logo={<StepLogo kind={kind} size={20} />} title={title} takes="cUSDC" yields={yields} privacy={privacy} accent={accent} />
    </button>
  );
}
