import clsx from "clsx";
import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";
import { BRANDS } from "@/shared/brand/brands";
import { ILLUSTRATION_WALLETS } from "@/shared/brand/illustration-wallets";
import { TokenLogo } from "@/shared/brand/token-logo";
import { WalletAvatar } from "@/shared/brand/wallet-avatar";
import { ButtonLink } from "@/shared/ui/button";
import { SealedAmount } from "@/shared/ui/sealed-amount";
import { StatusLabel, type StatusTone } from "@/shared/ui/status-label";
import { ArrivalWires } from "./arrival-wires";
import { CoinMark } from "./coin-mark";
import bubble from "./images/bubble.webp";
import { NearStation } from "./near-station";
import { SectionHeading } from "./section-heading";

type Holding = { amount: string; chain: string; logo: StaticImageData; inset?: boolean };

const HOLDINGS: readonly Holding[] = [
  { amount: "1 SOL", chain: "Solana", logo: BRANDS.solana.logo },
  { amount: "0.05 ETH", chain: "Ethereum", logo: BRANDS.ethereum.logo, inset: true },
  { amount: "100 USDC", chain: "Base", logo: BRANDS.usdc.logo },
  { amount: "0.002 BTC", chain: "Bitcoin", logo: BRANDS.bitcoin.logo },
];

const TEAM = [
  { name: "Budi", wallet: ILLUSTRATION_WALLETS.budi },
  { name: "Sari", wallet: ILLUSTRATION_WALLETS.sari },
  { name: "Joko", wallet: ILLUSTRATION_WALLETS.joko },
] as const;

const CARD = "flex h-14 items-center gap-3 rounded-xl bg-paper px-3 text-sm shadow-node";

type StageProps = { place: string; title: string; tone: StatusTone; status: string; note: string; children: ReactNode };

function Stage({ place, title, tone, status, note, children }: StageProps) {
  return (
    <li className={clsx("grid gap-5 lg:row-span-3 lg:row-start-1 lg:grid-rows-subgrid lg:gap-7", place)}>
      <h3 className="text-center text-lg">{title}</h3>
      {children}
      <div className="grid content-start justify-items-center gap-2 text-center">
        <StatusLabel tone={tone}>{status}</StatusLabel>
        <p className="max-w-[17rem] text-sm text-balance text-ink/70">{note}</p>
      </div>
    </li>
  );
}

export function Arrivals() {
  return (
    <section id="arrivals" data-scene="arrivals" aria-label="Bring money in" className="page-width pt-24 lg:pt-36">
      <SectionHeading title="Bring money in from 31 chains">
        More than 150 tokens can become private USDC that pays your team, through NEAR Intents.
      </SectionHeading>
      <ul
        data-part="panel"
        className="mt-12 grid rounded-3xl bg-stone px-5 py-8 sm:px-8 lg:mt-16 lg:grid-cols-[12.5rem_minmax(0,1fr)_6rem_minmax(0,1fr)_10rem_minmax(0,1fr)_10.5rem] xl:grid-cols-[15rem_minmax(0,1fr)_6rem_minmax(0,1fr)_12rem_minmax(0,1fr)_15rem] lg:grid-rows-[auto_16.25rem_auto] lg:gap-y-7 lg:px-10 lg:py-12"
      >
        <Stage place="lg:col-start-1" title="You hold" tone="ok" status="Live quote" note="Prices and times come from NEAR Intents.">
          <ul className="grid grid-cols-2 gap-3 lg:grid-cols-1">
            {HOLDINGS.map(({ amount, chain, logo, inset }) => (
              <li key={chain} data-part="holding" className={CARD}>
                <CoinMark logo={logo} inset={inset} />
                <span className="grid gap-0.5 leading-tight lg:flex lg:flex-1 lg:items-center lg:justify-between">
                  <span className="whitespace-nowrap">{amount}</span>
                  <span className="text-xs text-faint">{chain}</span>
                </span>
              </li>
            ))}
          </ul>
        </Stage>
        <ArrivalWires flow="inflow" place="lg:col-start-2" />
        <NearStation place="lg:col-start-3 lg:row-start-2" />
        <ArrivalWires flow="crossing" place="lg:col-start-4" />
        <Stage
          place="lg:col-start-5"
          title="It becomes private"
          tone="warn"
          status="Simulated arrival"
          note="Test USDC arrives, then really becomes cUSDC on BSC testnet."
        >
          <div data-part="hub" className="relative mx-auto grid size-48 place-items-center self-center lg:size-40 xl:size-48">
            <Image src={bubble} alt="" sizes="14rem" className="absolute inset-0 size-full scale-106" />
            <span className="relative grid justify-items-center gap-3 text-white">
              <span className="grid rounded-full bg-white">
                <TokenLogo token="cUSDC" size={56} />
              </span>
              cUSDC
            </span>
          </div>
        </Stage>
        <ArrivalWires flow="outflow" place="lg:col-start-6" />
        <Stage place="lg:col-start-7" title="It pays your team" tone="ok" status="Real on BSC testnet" note="Each person can open only their own pay.">
          <ul className="grid content-center gap-3 sm:max-lg:grid-cols-3">
            {TEAM.map(({ name, wallet }) => (
              <li key={name} data-part="payee" className={CARD}>
                <WalletAvatar address={wallet} name={name} size={32} />
                <span className="flex-1">{name}</span>
                <SealedAmount value={null} seed={name} showToken={false} />
              </li>
            ))}
          </ul>
        </Stage>
      </ul>
      <div className="mt-8 flex justify-center">
        <ButtonLink href="/docs/bridge/overview" variant="secondary">
          See how Bridge works
        </ButtonLink>
      </div>
    </section>
  );
}
