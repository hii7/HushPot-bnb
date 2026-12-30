"use client";

import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";
import { settle } from "./transitions";

export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user" transition={settle}>
      {children}
    </MotionConfig>
  );
}
