import { BrandLogo } from "@/shared/brand/brand-logo";
import { StatusLabel } from "@/shared/ui/status-label";
import { EARN_FACTS } from "./copy";
import { EarnDesk } from "./earn-desk";

export function PrivateEarn() {
  return (
    <section
      id="private-earn"
      aria-labelledby="private-earn-title"
      className="mt-8 grid scroll-mt-24 gap-8 rounded-panel bg-paper p-6 ring-1 ring-line sm:p-8 lg:grid-cols-[minmax(0,1fr)_25rem] lg:gap-12"
    >
      <div className="grid content-start gap-5">
        <div className="flex flex-wrap items-center gap-2.5">
          <BrandLogo name="privacy-pools" size={40} />
          <span className="text-sm">Privacy Pools</span>
          <StatusLabel tone="warn">Simulated mainnet</StatusLabel>
        </div>
        <div className="grid gap-2">
          <h2 id="private-earn-title" className="text-title">
            Private Earn
          </h2>
          <p className="max-w-prose text-pretty text-slate">
            Earn Aave yield on idle USDT, then withdraw to any wallet without pointing back to your deposit.
          </p>
        </div>
        <dl className="grid gap-4 border-t border-line pt-5">
          {EARN_FACTS.map(({ title, text }) => (
            <div key={title} className="grid gap-0.5 sm:grid-cols-[7rem_1fr] sm:gap-4">
              <dt className="text-sm">{title}</dt>
              <dd className="text-sm text-pretty text-slate">{text}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="rounded-panel p-5 ring-1 ring-line sm:p-6">
        <EarnDesk />
      </div>
    </section>
  );
}
