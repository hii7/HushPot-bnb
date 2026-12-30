"use client";

import { useReducedMotion } from "motion/react";
import { useRef, useState } from "react";

type Point = { x: number; y: number };

export type Flight = { id: number; amount: bigint; from: Point; to: Point };

const DEPARTURE_GAP = 12;
const FLYER_SPACE = 170;

export function useAmountFlight() {
  const stage = useRef<HTMLDivElement>(null);
  const origin = useRef<HTMLSpanElement>(null);
  const destination = useRef<HTMLSpanElement>(null);
  const reducedMotion = useReducedMotion();
  const [flight, setFlight] = useState<Flight | null>(null);
  const [arrivals, setArrivals] = useState(0);

  function land() {
    setFlight(null);
    setArrivals((count) => count + 1);
  }

  function launch(amount: bigint) {
    const bounds = stage.current?.getBoundingClientRect();
    const start = origin.current?.getBoundingClientRect();
    const end = destination.current?.getBoundingClientRect();
    if (reducedMotion || !bounds || !start || !end) {
      land();
      return;
    }
    setFlight({
      id: arrivals,
      amount,
      from: {
        x: Math.min(start.right - bounds.left + DEPARTURE_GAP, bounds.width - FLYER_SPACE),
        y: start.top - bounds.top + start.height / 2,
      },
      to: { x: end.left - bounds.left, y: end.top - bounds.top + end.height / 2 },
    });
  }

  return { stage, origin, destination, flight, arrivals, launch, land };
}
