"use client";

import { formatAmount, shortenAddress } from "@hushpot/domain";
import { ArrowsClockwiseIcon, LockSimpleIcon } from "@phosphor-icons/react";
import type { ReactNode } from "react";
import { useBridgeStore, type BridgeArrival } from "@/shared/stores/bridge-store";
import { useWalletStore } from "@/shared/stores/wallet-store";
import { Button, ButtonLink } from "@/shared/ui/button";
import { BridgeRows } from "./bridge-rows";
import { describeOrder, formatPrivate } from "./format";
import { ProgressButton } from "./progress-button";

type ArrivalViewProps = { arrival: BridgeArrival; onward: ReactNode };

function PublicArrival({ arrival }: { arrival: BridgeArrival }) {
  const finish = useBridgeStore((state) => state.finish);
  const account = useWalletStore((state) => state.account);
  const amount = formatAmount(arrival.quote.arrives, "USDC");
  if (account !== null && account !== arrival.account)
    return <p className="text-sm text-pretty text-slate">Switch your wallet back to {shortenAddress(arrival.account)}, where the test USDC arrived.</p>;
  return (
    <ProgressButton
      note={`The ${amount} test USDC is in your public balance, but it is not private yet. Continue from here, nothing is minted again.`}
      icon={<LockSimpleIcon size={18} />}
      onClick={finish}
    >
      Make it private
    </ProgressButton>
  );
}

export function ArrivalView({ arrival, onward }: ArrivalViewProps) {
  const startOver = useBridgeStore((state) => state.startOver);
  const activity = useBridgeStore((state) => state.activity);
  const { quote, isPrivate } = arrival;
  return (
    <div className="grid gap-4">
      <BridgeRows
        rows={[
          { label: "Sent, simulated", value: describeOrder(quote.order) },
          { label: "Arrived", value: `${formatAmount(quote.arrives, "USDC")} test USDC` },
          { label: "Now private", value: isPrivate ? formatPrivate(quote.arrives) : "Not yet" },
        ]}
      />
      {isPrivate ? (
        <>
          {onward}
          <ButtonLink href="/profile" variant="secondary">
            See it in Profile
          </ButtonLink>
        </>
      ) : (
        <PublicArrival arrival={arrival} />
      )}
      <Button variant="secondary" icon={<ArrowsClockwiseIcon size={16} />} disabled={activity !== null} onClick={startOver}>
        Bridge again
      </Button>
    </div>
  );
}
