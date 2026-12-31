"use client";

import { TrashIcon } from "@phosphor-icons/react";
import { Button } from "@/shared/ui/button";
import { useBuilderStore } from "../builder-store";
import { useEarnSlot } from "../earn-slot";

export function EarnEditor() {
  const removeEarn = useBuilderStore((state) => state.removeEarn);
  return (
    <div className="grid gap-3">
      {useEarnSlot()}
      <Button variant="danger" icon={<TrashIcon size={16} />} onClick={removeEarn}>
        Remove from canvas
      </Button>
    </div>
  );
}
