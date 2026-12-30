import type { CSSProperties } from "react";

type Edge = "top" | "bottom";

const NOTCH = "14px";

function notch(edge: Edge): CSSProperties {
  const corners = ["left", "right"].map(
    (side) => `radial-gradient(circle ${NOTCH} at ${side} ${edge}, transparent 96%, black)`,
  );
  return { maskImage: corners.join(", "), maskComposite: "intersect" };
}

export const NOTCHED: Record<Edge, CSSProperties> = { top: notch("top"), bottom: notch("bottom") };
