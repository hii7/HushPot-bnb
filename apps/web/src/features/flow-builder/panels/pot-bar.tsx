"use client";

import { sumAmounts, type Step } from "@hushpot/domain";
import { motion } from "motion/react";
import { STEP_BRANDS } from "@/shared/brand/brands";
import { glide } from "@/shared/motion/transitions";
import type { Preview } from "../model/preview";

const SCALE = 10_000n;

function shareOf(amount: bigint, whole: bigint): number {
  return whole > 0n ? Number((amount * SCALE) / whole) / 100 : 0;
}

export function PotBar({ steps, preview }: { steps: readonly Step[]; preview: Preview }) {
  const pot = sumAmounts([preview.potLeft, ...preview.results.map((result) => result.paid)]);
  return (
    <div aria-hidden="true" className="flex h-3 gap-0.5 overflow-hidden rounded-full bg-seal-soft">
      {steps.map((step, index) => {
        const share = shareOf(preview.results[index]?.paid ?? 0n, pot);
        return (
          share > 0 && (
            <motion.span
              key={step.id}
              className="origin-left"
              style={{ width: `${share}%`, backgroundColor: STEP_BRANDS[step.kind].accent }}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: index < preview.reached ? 1 : 0 }}
              transition={glide}
            />
          )
        );
      })}
    </div>
  );
}
