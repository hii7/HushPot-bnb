import { animate, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { glide } from "@/shared/motion/transitions";
import type { Point } from "../model/chain";

type Points = Record<string, Point>;

function isAt(points: Points, targets: Points): boolean {
  return Object.entries(targets).every(([id, target]) => points[id]?.x === target.x && points[id]?.y === target.y);
}

function between(from: Points, to: Points, amount: number): Points {
  return Object.fromEntries(
    Object.entries(to).map(([id, target]) => {
      const start = from[id] ?? target;
      return [id, { x: start.x + (target.x - start.x) * amount, y: start.y + (target.y - start.y) * amount }];
    }),
  );
}

export function useGlide(targets: Points, heldId: string | null) {
  const [points, setPoints] = useState(targets);
  const latest = useRef(targets);
  const reduced = useReducedMotion();

  useEffect(() => {
    const from = latest.current;
    if (isAt(from, targets)) return;
    const controls = animate(0, 1, {
      ...(reduced ? { duration: 0 } : glide),
      onUpdate: (amount) => {
        const next = between(from, targets, amount);
        const held = heldId === null ? undefined : latest.current[heldId];
        latest.current = heldId !== null && held ? { ...next, [heldId]: held } : next;
        setPoints(latest.current);
      },
    });
    return () => controls.stop();
  }, [targets, heldId, reduced]);

  function place(id: string, point: Point) {
    latest.current = { ...latest.current, [id]: point };
    setPoints(latest.current);
  }

  return { points, place };
}
