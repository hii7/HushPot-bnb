"use client";

import { motion } from "motion/react";
import { glide } from "@/shared/motion/transitions";
import { PotMark } from "../ui/pot-mark";

export function RunProgress({ busy }: { busy: boolean }) {
  return (
    <div role="status">
      {busy && (
        <div className="relative flex items-center gap-4 overflow-hidden rounded-panel bg-seal-soft p-4 text-sm">
          <PotMark />
          Encrypting the amounts. Confirm the run in your wallet, and the receipt opens next.
          <motion.span
            aria-hidden="true"
            className="absolute bottom-0 left-0 h-1 w-1/3 bg-seal"
            initial={{ x: "-100%" }}
            animate={{ x: "300%" }}
            transition={{ ...glide, duration: 1.1, repeat: Infinity }}
          />
        </div>
      )}
    </div>
  );
}
