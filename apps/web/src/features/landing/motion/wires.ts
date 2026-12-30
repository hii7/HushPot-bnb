import { part } from "./scene";

type Port = { x: number; y: number; outX: number; outY: number };

const SLACK = 210;
const TUCK = 6;

function portToward(pane: DOMRect, other: DOMRect, origin: DOMRect): Port {
  const middle = pane.left + pane.width / 2;
  if (pane.top < other.top) {
    return { x: middle - origin.left, y: pane.bottom - origin.top - TUCK, outX: 0, outY: SLACK };
  }
  const side = other.left + other.width / 2 > middle ? 1 : -1;
  return {
    x: middle + side * (pane.width / 2 - TUCK) - origin.left,
    y: pane.top + pane.height / 2 - origin.top,
    outX: side * SLACK,
    outY: 0,
  };
}

function wirePath(from: Port, to: Port): string {
  return `M${from.x} ${from.y}C${from.x + from.outX} ${from.y + from.outY} ${to.x + to.outX} ${to.y + to.outY} ${to.x} ${to.y}`;
}

export function trackWires(section: HTMLElement): () => void {
  const [sky] = part(section, "sky");
  const wires = part(section, "wire").map((wire) => ({
    from: section.querySelector(`[data-pane="${wire.dataset.from}"]`),
    to: section.querySelector(`[data-pane="${wire.dataset.to}"]`),
    paths: wire.querySelectorAll("path"),
  }));

  return () => {
    const origin = sky?.getBoundingClientRect();
    if (!origin || origin.bottom < 0) return;
    const drawings = wires.map(({ from, to, paths }) => {
      const start = from?.getBoundingClientRect();
      const end = to?.getBoundingClientRect();
      if (!start?.width || !end?.width) return null;
      return { paths, path: wirePath(portToward(start, end, origin), portToward(end, start, origin)) };
    });
    for (const drawing of drawings) {
      drawing?.paths.forEach((path) => path.setAttribute("d", drawing.path));
    }
  };
}
