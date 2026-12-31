import { RobotIcon, ShieldCheckIcon } from "@phosphor-icons/react/ssr";
import type { ReactNode } from "react";
import { STEP_TRAITS, type Address, type StepKind } from "@hushpot/domain";
import { ILLUSTRATION_WALLETS } from "@/shared/brand/illustration-wallets";
import { STEP_BRANDS } from "@/shared/brand/brands";
import { BrandLogo, StepLogo } from "@/shared/brand/brand-logo";
import { WalletAvatar } from "@/shared/brand/wallet-avatar";
import { SealedAmount } from "@/shared/ui/sealed-amount";

export type CanvasNode = {
  id: string;
  title: string;
  logo: ReactNode;
  accent: string;
  body: ReactNode;
  footer: ReactNode;
  left: number;
  top: number;
};

function Sealed({ rule, seed }: { rule: string; seed: string }) {
  return (
    <>
      <span className="text-white/60">{rule}</span>
      <SealedAmount value={null} seed={seed} onNavy showToken={false} className="text-base" />
    </>
  );
}

function Person({ name, wallet }: { name: string; wallet: Address }) {
  return (
    <>
      <WalletAvatar address={wallet} name={name} size={26} />
      {name}
    </>
  );
}

function stepNode(kind: StepKind) {
  return { title: STEP_TRAITS[kind].title, logo: <StepLogo kind={kind} size={22} />, accent: STEP_BRANDS[kind].accent };
}

export const CANVAS_NODES: readonly CanvasNode[] = [
  {
    id: "trigger",
    title: "Your agent",
    logo: <RobotIcon size={20} aria-hidden="true" />,
    accent: "#ffd84d",
    body: "Starts the run",
    footer: (
      <>
        <ShieldCheckIcon size={16} weight="fill" className="text-[#5fd39b]" aria-hidden="true" />
        You approve
      </>
    ),
    left: 3,
    top: 36,
  },
  {
    ...stepNode("pay"),
    id: "salary",
    body: <Person name="Sari" wallet={ILLUSTRATION_WALLETS.sari} />,
    footer: <Sealed rule="Fixed" seed="canvas-sari" />,
    left: 22.5,
    top: 11,
  },
  {
    ...stepNode("pay"),
    id: "bill",
    body: <Person name="Cable Store" wallet={ILLUSTRATION_WALLETS.supplier} />,
    footer: <Sealed rule="Up to" seed="canvas-store" />,
    left: 42,
    top: 42,
  },
  {
    ...stepNode("swap"),
    id: "swap",
    body: "USDC to BNB",
    footer: <Sealed rule="Fixed" seed="canvas-swap" />,
    left: 61.5,
    top: 14,
  },
  {
    id: "server",
    title: "MCP server",
    logo: <BrandLogo name="mcp" size={22} />,
    accent: "#8fadff",
    body: "One MCP URL",
    footer: (
      <>
        <BrandLogo name="claude" size={20} />
        <BrandLogo name="cursor" size={20} />
        <BrandLogo name="opencode" size={20} />
      </>
    ),
    left: 81,
    top: 38,
  },
];

export function CanvasNodeCard({ title, logo, accent, body, footer }: CanvasNode) {
  return (
    <div className="relative">
      <span
        data-part="glow"
        aria-hidden="true"
        className="absolute -inset-5 rounded-[2rem] opacity-10 blur-2xl lg:opacity-25"
        style={{ backgroundColor: accent }}
      />
      <div className="relative rounded-2xl border border-white/14 bg-[#202022] p-1.5 text-sm whitespace-nowrap text-white lg:text-xs xl:text-sm">
        <h3 className="flex h-9 items-center gap-2 px-2">
          {logo}
          <span className="flex-1">{title}</span>
          <span aria-hidden="true" className="size-1.5 rounded-full" style={{ backgroundColor: accent }} />
        </h3>
        <div className="grid gap-2.5 rounded-xl border border-white/8 bg-[#2c2c2f] p-2.5">
          <span className="flex min-h-7 items-center gap-2">{body}</span>
          <span className="flex min-h-9 items-center gap-2 rounded-lg bg-[#121213] px-2.5">{footer}</span>
        </div>
      </div>
    </div>
  );
}
