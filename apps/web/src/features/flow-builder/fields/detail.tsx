import type { ReactNode } from "react";

type DetailProps = { label: string; value: ReactNode; logo?: ReactNode; hint?: string };

export function Detail({ label, value, logo, hint }: DetailProps) {
  return (
    <div className="grid gap-1.5 text-sm">
      <span>{label}</span>
      <span className="flex min-h-11 items-center gap-2.5 rounded-control bg-paper px-3">
        {logo}
        {value}
      </span>
      {hint && <p className="text-xs text-faint">{hint}</p>}
    </div>
  );
}
