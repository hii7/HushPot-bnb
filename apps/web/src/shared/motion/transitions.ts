import type { Transition } from "motion/react";

export const settle: Transition = { type: "spring", duration: 0.5, bounce: 0.12 };

export const swift: Transition = { duration: 0.22, ease: [0.22, 1, 0.36, 1] };

export const glide: Transition = { duration: 0.7, ease: [0.22, 1, 0.36, 1] };
