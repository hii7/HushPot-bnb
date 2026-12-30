type DotMatrixProps = { rows: readonly string[]; className?: string };

function dotPath(rows: readonly string[]): string {
  return rows
    .flatMap((row, y) => [...row].map((cell, x) => (cell === "#" ? `M${x + 0.5} ${y + 0.5}h0` : "")))
    .join("");
}

export function DotMatrix({ rows, className }: DotMatrixProps) {
  return (
    <svg data-part="dots" viewBox={`0 0 ${rows[0]?.length ?? 0} ${rows.length}`} aria-hidden="true" className={className}>
      <path d={dotPath(rows)} fill="none" stroke="currentColor" strokeWidth="0.78" strokeLinecap="round" />
    </svg>
  );
}
