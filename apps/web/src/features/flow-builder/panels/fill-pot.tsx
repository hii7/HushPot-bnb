"use client";

import { useBridgeStore } from "@/shared/stores/bridge-store";
import { Button } from "@/shared/ui/button";
import { useBuilderStore } from "../builder-store";

export function FillPot() {
  const arrival = useBridgeStore((state) => state.arrival);
  const editDraft = useBuilderStore((state) => state.editDraft);
  const inspect = useBuilderStore((state) => state.inspect);
  if (!arrival?.isPrivate) return null;
  const amount = arrival.quote.arrives;

  function fill() {
    editDraft({ pot: amount });
    inspect(null);
  }

  return (
    <Button size="lg" onClick={fill}>
      Set the pot to this amount
    </Button>
  );
}
