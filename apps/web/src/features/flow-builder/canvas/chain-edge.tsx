"use client";

import { getBezierPath, type Edge, type EdgeProps } from "@xyflow/react";
import { motion, useReducedMotion } from "motion/react";
import { glide } from "@/shared/motion/transitions";
import { useBuilderStore } from "../builder-store";
import { useProgress } from "../nodes/use-progress";

export type ChainEdge = Edge<{ targetIndex: number; accent: string }, "chain">;

export function ChainEdgeLine({ data, ...ends }: EdgeProps<ChainEdge>) {
  const reduced = useReducedMotion();
  const passed = useProgress(data?.targetIndex ?? 0) !== "idle";
  const published = useBuilderStore((state) => state.published !== null);
  const [path] = getBezierPath(ends);
  const accent = published ? "var(--color-seal)" : (data?.accent ?? "var(--color-field)");
  return (
    <g fill="none" strokeLinecap="round">
      <motion.path
        d={path}
        stroke="var(--color-ink)"
        strokeWidth={1.25}
        strokeOpacity={0.5}
        initial={reduced ? false : { pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={glide}
      />
      <motion.path
        d={path}
        stroke={accent}
        strokeWidth={2}
        initial={false}
        animate={{ pathLength: passed ? 1 : 0, opacity: passed ? 1 : 0 }}
        transition={{ ...glide, duration: reduced ? 0 : 0.4 }}
      />
    </g>
  );
}
