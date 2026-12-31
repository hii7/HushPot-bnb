"use client";

import type { ComponentProps } from "react";
import { Button } from "@/shared/ui/button";
import { useBuilderStore } from "../builder-store";

export function DraftSwitch({ variant = "secondary", className }: Pick<ComponentProps<typeof Button>, "variant" | "className">) {
  const empty = useBuilderStore((state) => state.draft.steps.length === 0);
  const stashed = useBuilderStore((state) => state.stash !== null);
  const published = useBuilderStore((state) => state.published !== null);
  const startEmpty = useBuilderStore((state) => state.startEmpty);
  const bringBack = useBuilderStore((state) => state.bringBack);
  if (published) return null;
  return (
    <Button variant={variant} className={className} onClick={empty ? bringBack : startEmpty}>
      {empty ? (stashed ? "Bring back my draft" : "Use the payroll template") : "Start empty"}
    </Button>
  );
}
