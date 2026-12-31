"use client";

import type { DragEvent } from "react";
import { BrandLogo } from "@/shared/brand/brand-logo";
import { useBuilderStore } from "../builder-store";
import { TileFace } from "./tile-face";

export const EARN_DRAG_TYPE = "application/x-hushpot-earn";

function carry(event: DragEvent) {
  event.dataTransfer.setData(EARN_DRAG_TYPE, "earn");
  event.dataTransfer.effectAllowed = "copy";
}

export function EarnTile({ disabled = false }: { disabled?: boolean }) {
  const placeEarn = useBuilderStore((state) => state.placeEarn);
  return (
    <button
      type="button"
      aria-label="Add Private Earn: Aave yield on a simulated mainnet, private with Privacy Pools"
      title="Aave yield on a simulated mainnet"
      draggable={!disabled}
      disabled={disabled}
      onDragStart={carry}
      onClick={() => placeEarn()}
      className="block w-full rounded-[0.875rem] text-left transition-shadow duration-200 *:pointer-events-none enabled:cursor-grab enabled:hover:shadow-float enabled:active:cursor-grabbing disabled:opacity-45"
    >
      <TileFace
        logo={<BrandLogo name="usdt" size={20} />}
        title="Private Earn"
        takes="USDT"
        yields="Aave"
        privacy="privacy-pools"
        accent="#26a17b"
      />
    </button>
  );
}
