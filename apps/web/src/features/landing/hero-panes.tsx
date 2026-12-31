import { ILLUSTRATION_WALLETS } from "@/shared/brand/illustration-wallets";
import { BrandLogo } from "@/shared/brand/brand-logo";
import { WalletAvatar } from "@/shared/brand/wallet-avatar";
import { SealedAmount } from "@/shared/ui/sealed-amount";
import { GlassPane } from "./glass-pane";
import { HeroWires } from "./hero-wires";

const TEAM = [
  { name: "Budi", wallet: ILLUSTRATION_WALLETS.budi },
  { name: "Sari", wallet: ILLUSTRATION_WALLETS.sari },
  { name: "Joko", wallet: ILLUSTRATION_WALLETS.joko },
] as const;

function SalaryCard() {
  return (
    <div className="grid gap-4">
      <span className="flex items-center gap-2.5 text-sm">
        <WalletAvatar address={ILLUSTRATION_WALLETS.sari} name="Sari" size={34} />
        Sari’s salary
      </span>
      <SealedAmount value={null} seed="sari" onNavy className="text-xl" />
    </div>
  );
}

function AgentChat() {
  return (
    <div className="grid gap-2.5 text-sm">
      <span className="flex items-center gap-2">
        <BrandLogo name="claude" size={26} />
        Claude
      </span>
      <span className="ml-auto rounded-xl bg-white px-3 py-2 text-[#111214]">Run the October payroll</span>
      <span className="text-balance">Ready. It needs your approval first.</span>
    </div>
  );
}

function PayrollCard() {
  return (
    <ul className="grid gap-2.5 text-sm">
      {TEAM.map(({ name, wallet }) => (
        <li key={name} className="flex items-center gap-2.5">
          <WalletAvatar address={wallet} name={name} size={26} />
          <span className="flex-1">{name}</span>
          <SealedAmount value={null} seed={name} onNavy showToken={false} />
        </li>
      ))}
    </ul>
  );
}

export function HeroPanes() {
  return (
    <div aria-hidden="true" className="max-xl:hidden">
      <HeroWires />
      <GlassPane id="salary" place="top-[29%] left-[14%] w-52" tilt="rotateY(20deg) rotateX(4deg)">
        <SalaryCard />
      </GlassPane>
      <GlassPane id="agent" place="top-[27%] right-[12%] w-64" tilt="rotateY(-20deg) rotateX(4deg)" delay={-3}>
        <AgentChat />
      </GlassPane>
      <GlassPane id="payroll" place="top-[54%] left-[52%] w-60" tilt="rotateY(-8deg) rotateX(8deg)" delay={-1.5}>
        <PayrollCard />
      </GlassPane>
    </div>
  );
}
