"use client";

import { AnimatePresence } from "motion/react";
import { useEffect } from "react";
import { useReveal } from "@/shared/lib/use-reveal";
import { useWalletStore } from "@/shared/stores/wallet-store";
import { AmountFlight } from "./amount-flight";
import { BridgeRail } from "./bridge-rail";
import { MakePrivateForm } from "./make-private-form";
import { PrivateBalance } from "./private-balance";
import { PublicBalance } from "./public-balance";
import { useAmountFlight } from "./use-amount-flight";

export function FundsDesk() {
  const account = useWalletStore((state) => state.account);
  const openBalance = useWalletStore((state) => state.openBalance);
  const loadBalances = useWalletStore((state) => state.loadBalances);
  const { revealed, opening, reveal } = useReveal(openBalance);
  const { stage, origin, destination, flight, arrivals, launch, land } = useAmountFlight();

  useEffect(() => {
    void loadBalances();
  }, [loadBalances]);

  return (
    <div ref={stage} className="relative grid gap-8 xl:grid-cols-[minmax(0,1fr)_23rem_minmax(0,1fr)] xl:gap-7">
      <PublicBalance figureRef={origin} />
      <section
        aria-labelledby="make-private"
        className="relative z-10 flex flex-col rounded-panel bg-paper p-6 pt-9 shadow-float ring-1 ring-ink/5 sm:p-7 sm:pt-9 xl:pt-7"
      >
        <BridgeRail />
        <h2 id="make-private" className="mb-5 flex items-center text-lg xl:mb-28 xl:h-11 xl:justify-center">
          From public to private
        </h2>
        <MakePrivateForm onStart={() => void reveal(false)} onConverted={launch} />
      </section>
      <PrivateBalance
        figureRef={destination}
        seed={`${account}-${arrivals}`}
        revealed={revealed}
        opening={opening}
        receiving={flight !== null}
        onToggle={() => void reveal(!revealed)}
      />
      <AnimatePresence>
        {flight && (
          <AmountFlight key={flight.id} flight={flight} seed={`${account}-${arrivals + 1}`} onLanded={land} />
        )}
      </AnimatePresence>
    </div>
  );
}
