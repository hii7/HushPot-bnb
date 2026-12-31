"use client";

import { TrashIcon } from "@phosphor-icons/react";
import { Button } from "@/shared/ui/button";
import { useBuilderStore } from "../builder-store";
import { useExtraSlot } from "../extra-slots";
import type { ExtraId } from "../nodes/extras";

export function ExtraEditor({ id }: { id: ExtraId }) {
  const removeExtra = useBuilderStore((state) => state.removeExtra);
  return (
    <div className="grid gap-3">
      {useExtraSlot(id)}
      <Button variant="danger" icon={<TrashIcon size={16} />} onClick={() => removeExtra(id)}>
        Remove from canvas
      </Button>
    </div>
  );
}
