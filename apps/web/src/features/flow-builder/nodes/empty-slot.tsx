"use client";

import { PlusIcon } from "@phosphor-icons/react";
import { useBuilderStore } from "../builder-store";

export function EmptySlot({ onAdd }: { onAdd?: () => void }) {
  const addStep = useBuilderStore((state) => state.addStep);
  return (
    <button
      type="button"
      onClick={onAdd ?? (() => addStep("pay"))}
      className="nodrag flex h-full min-h-34 w-full items-center justify-center gap-2 rounded-panel border border-dashed border-field bg-shell text-sm text-slate transition-colors hover:border-ink hover:text-ink"
    >
      <span className="grid size-8 place-items-center rounded-full bg-well text-ink">
        <PlusIcon size={16} />
      </span>
      Add the first step
    </button>
  );
}
