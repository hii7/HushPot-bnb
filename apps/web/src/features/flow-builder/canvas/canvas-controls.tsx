"use client";

import { CornersOutIcon, MinusIcon, PlusIcon, RowsIcon } from "@phosphor-icons/react";
import { Panel, useReactFlow } from "@xyflow/react";
import type { ReactNode } from "react";
import { useBuilderStore } from "../builder-store";

const ZOOM_MS = 220;

function ControlButton({ label, onClick, children }: { label: string; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      className="grid size-10 place-items-center rounded-control border border-rim/8 bg-mist text-slate transition-colors hover:bg-well hover:text-ink"
    >
      {children}
    </button>
  );
}

export function CanvasControls({ onFit }: { onFit: () => void }) {
  const { zoomIn, zoomOut } = useReactFlow();
  const tidy = useBuilderStore((state) => state.tidy);
  const untidy = useBuilderStore((state) => Object.keys(state.moved).length > 0);
  return (
    <Panel position="center-right" className="flex flex-col gap-1.5">
      <ControlButton label="Zoom in" onClick={() => void zoomIn({ duration: ZOOM_MS })}>
        <PlusIcon size={16} />
      </ControlButton>
      <ControlButton label="Zoom out" onClick={() => void zoomOut({ duration: ZOOM_MS })}>
        <MinusIcon size={16} />
      </ControlButton>
      <ControlButton label="Fit the whole flow" onClick={onFit}>
        <CornersOutIcon size={16} />
      </ControlButton>
      {untidy && (
        <ControlButton label="Line up the steps" onClick={tidy}>
          <RowsIcon size={16} />
        </ControlButton>
      )}
    </Panel>
  );
}
