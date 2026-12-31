"use client";

import { EdgeLabelRenderer, getBezierPath, type Edge, type EdgeProps } from "@xyflow/react";
import { useBridgeStore } from "@/shared/stores/bridge-store";

export type FeedEdge = Edge<{ label: string; accent: string }, "feed">;

export function FeedEdgeLine({ data, ...ends }: EdgeProps<FeedEdge>) {
  const filled = useBridgeStore((state) => state.arrival?.isPrivate ?? false);
  const [path, labelX, labelY] = getBezierPath(ends);
  return (
    <>
      <path
        d={path}
        fill="none"
        stroke={data?.accent}
        strokeWidth={2}
        strokeLinecap="round"
        strokeDasharray={filled ? undefined : "4 6"}
      />
      <EdgeLabelRenderer>
        <span
          className="absolute rounded-full bg-board px-2.5 py-0.5 text-xs whitespace-nowrap text-slate"
          style={{ transform: `translate(-50%, -50%) translate(${labelX}px, ${labelY}px)` }}
        >
          {data?.label}
        </span>
      </EdgeLabelRenderer>
    </>
  );
}
