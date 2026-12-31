import clsx from "clsx";
import { motion } from "motion/react";
import { swift } from "@/shared/motion/transitions";
import type { Box } from "./place-card";

export function Spotlight({ box, inDialog }: { box: Box; inDialog: boolean }) {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 0, scale: 1.06 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={swift}
      style={box}
      className={clsx(
        "fixed rounded-[0.875rem] ring-2 ring-paper outline-2 outline-offset-2 outline-seal",
        inDialog
          ? "shadow-[0_0_0_200vmax_rgb(17_18_20/0.1)] night:shadow-[0_0_0_200vmax_rgb(0_0_0/0.22)]"
          : "shadow-[0_0_0_200vmax_rgb(17_18_20/0.32)] night:shadow-[0_0_0_200vmax_rgb(0_0_0/0.45)]",
      )}
    />
  );
}
