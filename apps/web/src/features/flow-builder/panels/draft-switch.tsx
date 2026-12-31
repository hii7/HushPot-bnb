"use client";

import type { ComponentProps } from "react";
import { Button } from "@/shared/ui/button";
import { useBuilderStore } from "../builder-store";
import { isUntouched } from "../model/examples";

export function DraftSwitch({ variant = "secondary", className }: Pick<ComponentProps<typeof Button>, "variant" | "className">) {
  const empty = useBuilderStore((state) => state.draft.steps.length === 0);
  const stashed = useBuilderStore((state) => state.stash !== null && isUntouched(state.draft));
  const published = useBuilderStore((state) => state.published !== null);
  const startEmpty = useBuilderStore((state) => state.startEmpty);
  const bringBack = useBuilderStore((state) => state.bringBack);
  if (published) return null;
  return (
    <Button variant={variant} className={className} onClick={empty || stashed ? bringBack : startEmpty}>
      {stashed ? "Bring back my draft" : empty ? "Use the payroll template" : "Start empty"}
    </Button>
  );
}
