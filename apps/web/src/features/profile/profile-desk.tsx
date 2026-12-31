"use client";

import { AnimatePresence } from "motion/react";
import { useEffect } from "react";
import { useReveal } from "@/shared/lib/use-reveal";
import { useWalletStore } from "@/shared/stores/wallet-store";
import { AmountFlight } from "./amount-flight";
import { MakePrivateForm } from "./make-private-form";
import { PrivateBalance } from "./private-balance";
import { ProfileCard } from "./profile-card";
import { PublicBalance } from "./public-balance";
import { useAmountFlight } from "./use-amount-flight";

export function ProfileDesk() {
  const account = useWalletStore((state) => state.account);
  const openBalance = useWalletStore((state) => state.openBalance);
  const loadBalances = useWalletStore((state) => state.loadBalances);
  const { revealed, opening, reveal } = useReveal(openBalance);
  const { stage, origin, destination, flight, arrivals, launch, land } = useAmountFlight();

  useEffect(() => {
    void loadBalances();
  }, [loadBalances]);

  return (
    <div className="grid gap-5">
      <ProfileCard />
      <div ref={stage} className="relative grid gap-5 lg:grid-cols-2">
        <PublicBalance figureRef={origin} />
        <PrivateBalance
          figureRef={destination}
          seed={`${account}-${arrivals}`}
          revealed={revealed}
          opening={opening}
          receiving={flight !== null}
          onToggle={() => void reveal(!revealed)}
        >
          <MakePrivateForm onStart={() => void reveal(false)} onConverted={launch} />
        </PrivateBalance>
        <AnimatePresence>
          {flight && (
            <AmountFlight key={flight.id} flight={flight} seed={`${account}-${arrivals + 1}`} onLanded={land} />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
