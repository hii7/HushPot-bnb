import clsx from "clsx";
import type { ReactNode } from "react";

type PanelCardProps = { emblem: ReactNode; title: string; aside?: ReactNode; children: ReactNode };

export function PanelCard({ emblem, title, aside, children }: PanelCardProps) {
  return (
    <section className="grid gap-4 rounded-panel border border-rim/6 bg-well p-4">
      <header className="flex min-h-7 items-center gap-2.5">
        {emblem}
        <h3 className="flex-1 text-sm">{title}</h3>
        {aside}
      </header>
      {children}
    </section>
  );
}

export function IconTile({ children, className = "bg-seal-soft text-seal" }: { children: ReactNode; className?: string }) {
  return (
    <span aria-hidden="true" className={clsx("grid size-7 shrink-0 place-items-center rounded-lg", className)}>
      {children}
    </span>
  );
}
