"use client";

import clsx from "clsx";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { glide, swift } from "@/shared/motion/transitions";
import { SealedAmount } from "@/shared/ui/sealed-amount";
import { FIGURE_TEXT } from "./balance-figure";
import type { Flight } from "./use-amount-flight";

const SEAL_AFTER_MS = 620;
const DEPARTURE_SCALE = 0.5;
const PILL = "absolute -inset-x-[0.4em] -inset-y-[0.3em] rounded-full";

type AmountFlightProps = { flight: Flight; seed: string; onLanded: () => void };

export function AmountFlight({ flight, seed, onLanded }: AmountFlightProps) {
  const [sealed, setSealed] = useState(false);
  const landed = useRef(false);

  useEffect(() => {
    const timer = setTimeout(() => setSealed(true), SEAL_AFTER_MS);
    return () => clearTimeout(timer);
  }, []);

  function land() {
    if (landed.current) return;
    landed.current = true;
    onLanded();
  }

  return (
    <motion.span
      aria-hidden="true"
      className={clsx(
        "pointer-events-none absolute top-0 left-0 z-20 flex origin-left -translate-y-1/2",
        FIGURE_TEXT,
      )}
      initial={{ ...flight.from, scale: DEPARTURE_SCALE }}
      animate={{ ...flight.to, scale: 1 }}
      exit={{ opacity: 0, transition: swift }}
      transition={{ ...glide, duration: 1.3, delay: 0.15, ease: [0.65, 0, 0.35, 1] }}
      onAnimationComplete={land}
    >
      <span className={clsx(PILL, "bg-paper shadow-float ring-1 ring-ink/10")} />
      <span className={clsx(PILL, "bg-seal transition-opacity duration-300", !sealed && "opacity-0")} />
      <SealedAmount className="relative" value={sealed ? null : flight.amount} seed={seed} showToken={false} onNavy />
    </motion.span>
  );
}
