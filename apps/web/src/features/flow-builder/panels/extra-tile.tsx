"use client";

import type { DragEvent } from "react";
import { BrandLogo } from "@/shared/brand/brand-logo";
import { useBuilderStore } from "../builder-store";
import { EXTRAS, type ExtraId } from "../nodes/extras";
import { TileFace } from "./tile-face";

export const EXTRA_DRAG_TYPE = "application/x-hushpot-extra";

export function ExtraTile({ id, disabled = false }: { id: ExtraId; disabled?: boolean }) {
  const placeExtra = useBuilderStore((state) => state.placeExtra);
  const { title, purpose, logo, takes, yields, partner, safeguard, accent } = EXTRAS[id];

  function carry(event: DragEvent) {
    event.dataTransfer.setData(EXTRA_DRAG_TYPE, id);
    event.dataTransfer.effectAllowed = "copy";
  }

  return (
    <button
      type="button"
      aria-label={`Add ${title}: ${purpose}, ${safeguard}`}
      title={purpose}
      draggable={!disabled}
      disabled={disabled}
      onDragStart={carry}
      onClick={() => placeExtra(id)}
      className="block w-full rounded-[0.875rem] text-left transition-shadow duration-200 *:pointer-events-none enabled:cursor-grab enabled:hover:shadow-float enabled:active:cursor-grabbing disabled:opacity-45"
    >
      <TileFace logo={<BrandLogo name={logo} size={20} />} title={title} takes={takes} yields={yields} privacy={partner} accent={accent} />
    </button>
  );
}
