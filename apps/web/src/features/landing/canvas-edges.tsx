import { CANVAS_NODES } from "./canvas-nodes";

const WIDTH = 1000;
const HEIGHT = 540;
const NODE_WIDTH = 16;
const PORT_DROP = 74;
const BEND = 46;

function edgePath(index: number): string {
  const from = CANVAS_NODES[index];
  const to = CANVAS_NODES[index + 1];
  if (!from || !to) return "";
  const startX = (from.left + NODE_WIDTH) * (WIDTH / 100);
  const endX = to.left * (WIDTH / 100);
  const startY = from.top * (HEIGHT / 100) + PORT_DROP;
  const endY = to.top * (HEIGHT / 100) + PORT_DROP;
  return `M${startX} ${startY}C${startX + BEND} ${startY} ${endX - BEND} ${endY} ${endX} ${endY}`;
}

const EDGES = CANVAS_NODES.slice(1).map((node, index) => ({ id: node.id, path: edgePath(index) }));

export function CanvasEdges() {
  return (
    <svg
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      preserveAspectRatio="none"
      aria-hidden="true"
      fill="none"
      className="absolute inset-0 size-full max-lg:hidden"
    >
      {EDGES.map(({ id, path }) => (
        <g key={id}>
          <path data-part="edge" d={path} pathLength="1" strokeDasharray="1" className="stroke-white/45" strokeWidth="1.3" />
          <path
            data-part="pulse"
            d={path}
            pathLength="1"
            strokeDasharray="0.22 2"
            strokeDashoffset="0.24"
            className="stroke-white"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
        </g>
      ))}
    </svg>
  );
}
