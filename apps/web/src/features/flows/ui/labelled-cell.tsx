import clsx from "clsx";
import type { ReactNode } from "react";

type LabelledCellProps = { label: string; children: ReactNode; className?: string };

export function LabelledCell({ label, children, className }: LabelledCellProps) {
  return (
    <div className={clsx("flex items-baseline justify-between gap-4", className)}>
      <span className="text-sm text-faint lg:sr-only">{label}</span>
      {children}
    </div>
  );
}
