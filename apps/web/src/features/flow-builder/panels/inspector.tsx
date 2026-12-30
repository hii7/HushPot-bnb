"use client";

import clsx from "clsx";
import { motion } from "motion/react";
import { swift } from "@/shared/motion/transitions";
import { usePanel } from "./use-panel";

export function Inspector() {
  const { key, title, detail, surface, emblem, body } = usePanel();
  return (
    <motion.div key={key} initial={{ opacity: 0.4 }} animate={{ opacity: 1 }} transition={swift}>
      <header className={clsx("sticky top-0 z-10 flex items-center gap-3 border-b border-rim/8 px-4 py-3", surface)}>
        {emblem}
        <div className="grid min-w-0">
          <h2 className="text-base leading-tight">{title}</h2>
          <p className="truncate text-xs text-slate">{detail}</p>
        </div>
      </header>
      <div className="p-4">{body}</div>
    </motion.div>
  );
}
