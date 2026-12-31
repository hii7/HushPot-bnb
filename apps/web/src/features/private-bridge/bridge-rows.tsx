import type { ReactNode } from "react";

export type BridgeRow = { label: string; value: ReactNode };

export function BridgeRows({ rows }: { rows: readonly BridgeRow[] }) {
  return (
    <dl className="grid gap-2.5 text-sm">
      {rows.map(({ label, value }) => (
        <div key={label} className="flex items-center justify-between gap-3">
          <dt className="text-slate">{label}</dt>
          <dd className="flex items-center gap-2 whitespace-nowrap tabular-nums">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
