"use client";

import clsx from "clsx";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { formatAmount, type TokenSymbol } from "@hushpot/domain";
import { swift } from "@/shared/motion/transitions";

type SealedAmountProps = {
  value: bigint | null;
  seed: string;
  token?: TokenSymbol;
  showToken?: boolean;
  onNavy?: boolean;
  className?: string;
};

const BAR_COUNT = 14;

function barHeights(seed: string): number[] {
  let state = 2166136261;
  for (const character of seed) state = Math.imul(state ^ character.charCodeAt(0), 16777619);
  return Array.from({ length: BAR_COUNT }, () => {
    state = Math.imul(state ^ (state >>> 13), 1540483477);
    return 0.35 + ((state >>> 0) % 100) / 154;
  });
}

function SealBars({ seed, onNavy }: { seed: string; onNavy: boolean }) {
  return (
    <motion.span
      key="sealed"
      className={clsx(
        "inline-flex h-[1em] items-center gap-[0.13em] leading-none before:-mr-[0.13em] before:w-0 before:content-['\\200b']",
        onNavy ? "text-white" : "text-seal",
      )}
      exit={{ opacity: 0 }}
      transition={swift}
    >
      {barHeights(seed).map((height, index) => (
        <motion.span
          key={index}
          className="w-[0.09em] min-w-px rounded-full bg-current"
          style={{ height: `${Math.round(height * 82)}%` }}
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ ...swift, delay: index * 0.012 }}
        />
      ))}
    </motion.span>
  );
}

function OpenAmount({ text }: { text: string }) {
  return (
    <motion.span key="open" className="inline-flex" exit={{ opacity: 0 }} transition={swift}>
      {[...text].map((character, index) => (
        <motion.span
          key={index}
          className="inline-block"
          initial={{ opacity: 0, y: "0.35em" }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...swift, delay: index * 0.018 }}
        >
          {character}
        </motion.span>
      ))}
    </motion.span>
  );
}

export function SealedAmount({
  value,
  seed,
  token = "cUSDC",
  showToken = true,
  onNavy = false,
  className,
}: SealedAmountProps) {
  const [visit, setVisit] = useState(0);
  const text = value === null ? null : formatAmount(value, token);

  useEffect(() => () => setVisit((count) => count + 1), []);

  return (
    <span className={clsx("inline-flex items-baseline gap-[0.35em] whitespace-nowrap", className)}>
      <span className="sr-only">
        {text === null ? "Encrypted amount" : text} {showToken && token}
      </span>
      <span aria-hidden="true" className="inline-flex items-center">
        <AnimatePresence key={visit} mode="popLayout" initial={false}>
          {text === null ? <SealBars key="sealed" seed={seed} onNavy={onNavy} /> : <OpenAmount key={text} text={text} />}
        </AnimatePresence>
      </span>
      {showToken && (
        <span aria-hidden="true" className={clsx("text-[0.82em]", onNavy ? "text-white/85" : "text-faint")}>
          {token}
        </span>
      )}
    </span>
  );
}
