import clsx from "clsx";
import type { ReactNode } from "react";
import { ILLUSTRATION_WALLETS } from "@/shared/brand/illustration-wallets";
import { BrandLogo, StepLogo } from "@/shared/brand/brand-logo";
import { NavyBackdrop } from "@/shared/brand/navy-backdrop";
import { WalletAvatar } from "@/shared/brand/wallet-avatar";
import { HiddenAndOpen } from "./hidden-and-open";

type Limit = { title: string; detail: string; surface: string; visual: ReactNode };

const LIMITS: readonly Limit[] = [
  {
    title: "The first run shows the steps on chain.",
    detail: "Before it, your strategy is sealed. After it, anyone can read the wallets, order, rules and schedule, but not the amounts.",
    surface: "bg-swap",
    visual: <StepLogo kind="pay" size={36} />,
  },
  {
    title: "Your MCP URL opens your strategy.",
    detail: "The HushPot server reads the strategy when your agent calls it. Anyone you give the URL to can read the steps, but cannot move money.",
    surface: "bg-bridge",
    visual: <BrandLogo name="mcp" size={36} />,
  },
  {
    title: "A bill you type to an AI is not private from that AI.",
    detail: "The AI provider and the HushPot server both read it. Fixed pay is never sent to either.",
    surface: "bg-earn",
    visual: <BrandLogo name="claude" size={36} />,
  },
  {
    title: "You cannot take back what an accountant has already been shown.",
    detail: "Access to past payments is permanent. Revoking a flow only stops future payments.",
    surface: "bg-seal-soft",
    visual: <WalletAvatar address={ILLUSTRATION_WALLETS.accountant} size={36} />,
  },
  {
    title: "Privacy depends on the Zama network.",
    detail: "Its operators hold the decryption key in shares. If enough of them worked together, they could open strategies and amounts.",
    surface: "bg-pay",
    visual: <BrandLogo name="zama" size={36} />,
  },
  {
    title: "The contracts are not audited.",
    detail: "HushPot runs on BSC testnet with test money. Do not rely on it for real salaries yet.",
    surface: "bg-mist",
    visual: <BrandLogo name="hushpot" size={36} />,
  },
  {
    title: "A swap batch with one person in it reveals the amount.",
    detail: "The total of each batch is public. Your share is only hidden when other people are in the same batch.",
    surface: "bg-swap",
    visual: <StepLogo kind="swap" size={36} />,
  },
  {
    title: "Bridge is public until the money is private.",
    detail: "The deposit on the other chain, the arrival and the amount you convert can be read by anyone. Your balance and payments after that are encrypted. The arrival is simulated today.",
    surface: "bg-bridge",
    visual: <BrandLogo name="near" size={36} />,
  },
];

export function PrivacyLimits() {
  return (
    <section aria-labelledby="privacy-limits" className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
      <div className="relative isolate flex flex-col gap-10 overflow-hidden rounded-panel bg-seal-deep p-5 pt-7 text-white sm:p-10">
        <NavyBackdrop />
        <div className="grid gap-3">
          <h2 id="privacy-limits" className="text-headline">
            Where privacy ends
          </h2>
          <p className="text-base text-pretty">Encryption hides your strategy and amounts, not everything. Know these eight limits first.</p>
        </div>
        <HiddenAndOpen />
      </div>
      <ul className="rounded-panel bg-paper px-5 py-2 shadow-node ring-1 ring-ink/5 sm:px-8 sm:py-3">
        {LIMITS.map((limit) => (
          <li
            key={limit.title}
            className="grid grid-cols-[3.5rem_1fr] gap-4 border-b border-line py-5 last:border-b-0 sm:gap-5"
          >
            <span className={clsx("grid size-14 place-items-center rounded-panel", limit.surface)}>{limit.visual}</span>
            <div className="grid content-center gap-1">
              <h3 className="text-lg leading-snug text-pretty">{limit.title}</h3>
              <p className="max-w-xl text-sm text-pretty text-slate">{limit.detail}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
