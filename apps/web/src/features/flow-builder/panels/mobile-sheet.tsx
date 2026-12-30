"use client";

import { Dialog } from "@/shared/ui/dialog";
import { useBuilderStore } from "../builder-store";
import { StepPalette } from "./step-palette";
import { usePanel } from "./use-panel";

const SHEET_LOOK = "max-[900px]:mb-0 max-[900px]:w-full max-[900px]:max-w-none max-[900px]:rounded-b-none";

export function MobileSheet() {
  const sheet = useBuilderStore((state) => state.sheet);
  const closeSheet = useBuilderStore((state) => state.closeSheet);
  const closePreview = useBuilderStore((state) => state.closePreview);
  const previewing = useBuilderStore((state) => state.preview !== null);
  const panel = usePanel();

  if (sheet === "palette")
    return (
      <Dialog key="palette" title="Add a step" onClose={closeSheet} className={SHEET_LOOK}>
        <StepPalette />
      </Dialog>
    );
  return (
    <Dialog
      key={panel.key}
      title={panel.title}
      description={panel.detail}
      media={panel.emblem}
      onClose={previewing ? closePreview : closeSheet}
      className={SHEET_LOOK}
    >
      {panel.body}
    </Dialog>
  );
}
