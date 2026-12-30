import clsx from "clsx";
import { useId, type ReactNode } from "react";

export const SURFACE = "rounded-panel bg-paper shadow-node ring-1 ring-line";

type PanelProps = {
  title: string;
  note?: ReactNode;
  aside?: ReactNode;
  className?: string;
  children: ReactNode;
};

export function Panel({ title, note, aside, className, children }: PanelProps) {
  const titleId = useId();
  return (
    <section aria-labelledby={titleId} className={clsx(SURFACE, "min-w-0 p-5 sm:p-7", className)}>
      <div className="mb-6 flex flex-wrap items-start justify-between gap-x-6 gap-y-3">
        <div className="grid gap-1">
          <h2 id={titleId} className="text-xl tracking-[-0.035em]">
            {title}
          </h2>
          {note && <p className="max-w-md text-sm text-slate">{note}</p>}
        </div>
        {aside}
      </div>
      {children}
    </section>
  );
}
