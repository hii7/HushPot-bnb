import { shortenAddress } from "@hushpot/domain";
import { GlobeHemisphereWestIcon } from "@phosphor-icons/react/ssr";
import type { ReactNode } from "react";
import { WalletAvatar } from "@/shared/brand/wallet-avatar";
import { SealedAmount } from "@/shared/ui/sealed-amount";
import { SAMPLE_PAYMENT } from "./sample-payment";

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid min-h-12 grid-cols-[4.5rem_1fr] items-center border-t border-line-strong/60 px-5">
      <dt className="text-faint">{label}</dt>
      <dd className="flex items-center gap-2.5">{children}</dd>
    </div>
  );
}

export function ExplorerCard() {
  const { from, to, date } = SAMPLE_PAYMENT;
  return (
    <article
      aria-labelledby="explorer-view"
      className="overflow-hidden rounded-control bg-mist font-mono text-xs shadow-float ring-1 ring-line-strong"
    >
      <h3 id="explorer-view" className="flex items-center gap-2.5 bg-line px-5 py-3.5 font-sans text-sm text-slate">
        <GlobeHemisphereWestIcon size={18} aria-hidden="true" />
        What a block explorer shows
      </h3>
      <p className="flex h-28 items-center px-5 text-5xl leading-none">
        <SealedAmount value={null} seed="sample-payment" showToken={false} />
      </p>
      <dl>
        <Row label="From">
          <WalletAvatar address={from} size={24} className="grayscale" />
          {shortenAddress(from)}
        </Row>
        <Row label="To">
          <WalletAvatar address={to} size={24} className="grayscale" />
          {shortenAddress(to)}
        </Row>
        <Row label="Date">{date}</Row>
        <Row label="Result">Success</Row>
      </dl>
      <p className="border-t border-line-strong/60 px-5 py-3.5 font-sans text-xs text-slate">
        It says success even when a step paid 0.
      </p>
    </article>
  );
}
