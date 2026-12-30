import { ArrowRightIcon, ProhibitIcon } from "@phosphor-icons/react";
import clsx from "clsx";
import type { ReactNode } from "react";

export type RouteEnd = { face: ReactNode; label: string; note: string };

type RouteStripProps = { from: RouteEnd; to: RouteEnd; blocked?: boolean };

function End({ face, label, note }: RouteEnd) {
  return (
    <div className="grid min-w-0 flex-1 justify-items-center gap-2 text-center">
      {face}
      <span className="grid max-w-full">
        <span className="line-clamp-2 text-sm text-balance text-ink">{label}</span>
        <span className="truncate text-xs text-slate">{note}</span>
      </span>
    </div>
  );
}

export function RouteStrip({ from, to, blocked = false }: RouteStripProps) {
  const Mark = blocked ? ProhibitIcon : ArrowRightIcon;
  return (
    <div className="flex items-start rounded-panel bg-mist px-3 py-5 ring-1 ring-line">
      <End {...from} />
      <span aria-hidden="true" className="flex h-12 w-24 shrink-0 items-center sm:w-32">
        <span className="h-px flex-1 border-t border-dashed border-field" />
        <span
          className={clsx(
            "grid size-9 place-items-center rounded-full",
            blocked ? "bg-stop-soft text-stop" : "bg-seal text-paper",
          )}
        >
          <Mark size={18} />
        </span>
        <span className="h-px flex-1 border-t border-dashed border-field" />
      </span>
      <End {...to} />
    </div>
  );
}
