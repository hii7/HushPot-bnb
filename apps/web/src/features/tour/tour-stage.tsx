"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { useTourStore } from "@/shared/stores/tour-store";
import { useWalletStore } from "@/shared/stores/wallet-store";
import { PLACES } from "./places";
import { FirstInvitation, ReturnInvitation } from "./invitation";
import { RunningTour } from "./running-tour";

function useConversionMemory() {
  useEffect(
    () =>
      useWalletStore.subscribe(({ account, balances }, previous) => {
        if (!balances || !previous.balances || account !== previous.account) return;
        if (balances.publicUsdc < previous.balances.publicUsdc) useTourStore.getState().remember({ convertedBy: account });
      }),
    [],
  );
}

export function TourStage() {
  const phase = useTourStore((state) => state.phase);
  const path = usePathname();
  const working = [PLACES.canvas, PLACES.flow, PLACES.receipt].some(({ matches }) => matches(path));
  useConversionMemory();

  if (phase === "running") return <RunningTour />;
  if (phase === "asking") return <ReturnInvitation />;
  return phase === "new" && !working ? <FirstInvitation /> : null;
}
