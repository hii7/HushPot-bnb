const WIRES = [
  { from: "agent", to: "payroll" },
  { from: "payroll", to: "salary" },
] as const;

export function HeroWires() {
  return (
    <svg aria-hidden="true" fill="none" className="absolute inset-0 size-full max-xl:hidden">
      {WIRES.map(({ from, to }) => (
        <g key={from} data-part="wire" data-from={from} data-to={to}>
          <path className="stroke-white/45" strokeWidth="1.5" />
          <path
            data-part="spark"
            pathLength="1"
            strokeDasharray="0.12 2"
            strokeDashoffset="0.14"
            className="stroke-white"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        </g>
      ))}
    </svg>
  );
}
