import clsx from "clsx";

const HEIGHT = 260;
const MIDDLE = HEIGHT / 2;

type Wire = readonly [from: number, to: number];
type Flow = "inflow" | "crossing" | "outflow";

const WIRES: Record<Flow, readonly Wire[]> = {
  inflow: [28, 96, 164, 232].map((row) => [row, MIDDLE]),
  crossing: [[MIDDLE, MIDDLE]],
  outflow: [62, 130, 198].map((row) => [MIDDLE, row]),
};

export function ArrivalWires({ flow, place }: { flow: Flow; place: string }) {
  const strong = flow === "crossing";
  return (
    <li role="presentation" className={clsx("justify-self-center py-5 lg:row-start-2 lg:justify-self-stretch lg:py-0", place)}>
      <svg
        viewBox={`0 0 100 ${HEIGHT}`}
        preserveAspectRatio="none"
        aria-hidden="true"
        fill="none"
        className="block size-full max-lg:hidden"
      >
        {WIRES[flow].map(([from, to]) => {
          const path = `M0 ${from}C50 ${from} 50 ${to} 100 ${to}`;
          return (
            <g key={`${from}-${to}`}>
              <path data-part="edge" d={path} pathLength="1" strokeDasharray="1" className="stroke-field/70" strokeWidth={strong ? 3 : 1.3} />
              <path
                data-part={flow}
                d={path}
                pathLength="1"
                strokeDasharray="0.22 2"
                strokeDashoffset="0.24"
                className="stroke-seal"
                strokeWidth={strong ? 4 : 2.4}
                strokeLinecap="round"
              />
            </g>
          );
        })}
      </svg>
      <span className={clsx("block h-10 lg:hidden", strong ? "w-[3px] bg-field/70" : "w-px bg-field/70")} />
    </li>
  );
}
