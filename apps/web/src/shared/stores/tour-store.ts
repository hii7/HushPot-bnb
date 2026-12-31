"use client";

import type { Address } from "@hushpot/domain";
import { create } from "zustand";
import { persist } from "zustand/middleware";

type TourPhase = "new" | "resting" | "asking" | "running";

type TourData = {
  phase: TourPhase;
  step: number;
  reached: number;
  flowPath: string | null;
  receiptPath: string | null;
  convertedBy: Address | null;
};

type TourActions = {
  request: () => void;
  begin: () => void;
  resume: () => void;
  leave: () => void;
  finish: () => void;
  goTo: (step: number) => void;
  remember: (visit: Partial<Pick<TourData, "flowPath" | "receiptPath" | "convertedBy">>) => void;
};

const FROM_THE_START = { step: 0, reached: 0, flowPath: null, receiptPath: null };

export const useTourStore = create<TourData & TourActions>()(
  persist(
    (set) => ({
      ...FROM_THE_START,
      phase: "new",
      convertedBy: null,
      request: () => set(({ step }) => ({ phase: step > 0 ? "asking" : "running" })),
      begin: () => set({ ...FROM_THE_START, phase: "running" }),
      resume: () => set({ phase: "running" }),
      leave: () => set({ phase: "resting" }),
      finish: () => set({ ...FROM_THE_START, phase: "resting" }),
      goTo: (step) => set(({ reached }) => ({ step, reached: Math.max(reached, step) })),
      remember: (visit) => set(visit),
    }),
    { name: "hushpot-tour" },
  ),
);
