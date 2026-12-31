"use client";

import { createContext, use, type ReactNode } from "react";
import type { ExtraId } from "./nodes/extras";

export type ExtraPanels = Record<ExtraId, ReactNode>;

const ExtraSlots = createContext<ExtraPanels | null>(null);

export function ExtraSlotsProvider({ panels, children }: { panels: ExtraPanels; children: ReactNode }) {
  return <ExtraSlots value={panels}>{children}</ExtraSlots>;
}

export function useExtraSlot(id: ExtraId): ReactNode {
  return use(ExtraSlots)?.[id];
}
