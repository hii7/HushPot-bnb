import { BrandLogo } from "@/shared/brand/brand-logo";
import { StatusLabel } from "@/shared/ui/status-label";
import { EARN_FACTS } from "./copy";
import { EarnDesk } from "./earn-desk";

export function EarnPanel() {
  return (
    <div className="grid gap-3">
      <section className="grid gap-4 rounded-panel border border-rim/6 bg-well p-4">
        <header className="flex min-h-7 flex-wrap items-center justify-between gap-2">
          <span className="flex items-center gap-2 text-sm whitespace-nowrap">
            <BrandLogo name="usdt" size={26} />
            Idle USDT
          </span>
          <StatusLabel tone="warn">Simulated mainnet</StatusLabel>
        </header>
        <EarnDesk />
      </section>
      <dl className="grid gap-3 rounded-panel border border-rim/6 bg-well p-4 text-sm">
        {EARN_FACTS.map(({ title, text }) => (
          <div key={title} className="grid gap-0.5">
            <dt>{title}</dt>
            <dd className="text-pretty text-slate">{text}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
