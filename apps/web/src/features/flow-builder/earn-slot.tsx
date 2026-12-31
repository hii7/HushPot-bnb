"use client";

import { createContext, use, type ReactNode } from "react";

const EarnSlot = createContext<ReactNode>(null);

export function EarnSlotProvider({ panel, children }: { panel: ReactNode; children: ReactNode }) {
  return <EarnSlot value={panel}>{children}</EarnSlot>;
}

export function useEarnSlot(): ReactNode {
  return use(EarnSlot);
}
