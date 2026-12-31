import type { ReactNode } from "react";
import { ILLUSTRATION_WALLETS } from "@/shared/brand/illustration-wallets";
import { BrandLogo } from "@/shared/brand/brand-logo";
import type { BrandName } from "@/shared/brand/brands";
import { WalletAvatar } from "@/shared/brand/wallet-avatar";

export function OwnerMessage({ children }: { children: ReactNode }) {
  return (
    <li className="flex items-end justify-end gap-2.5 pl-8">
      <p className="rounded-panel rounded-br-sm bg-seal px-4 py-3 text-balance text-paper">
        <span className="sr-only">You: </span>
        {children}
      </p>
      <WalletAvatar address={ILLUSTRATION_WALLETS.owner} size={32} />
    </li>
  );
}

type AgentMessageProps = { client: BrandName; tool: string; children: ReactNode };

export function AgentMessage({ client, tool, children }: AgentMessageProps) {
  return (
    <li className="grid grid-cols-[2rem_minmax(0,1fr)] gap-2.5">
      <BrandLogo name={client} size={32} />
      <div className="grid gap-3">
        <p className="flex h-8 items-center gap-2 text-xs text-slate">
          <span className="sr-only">Agent: </span>
          Used <code className="rounded-md bg-mist px-1.5 py-0.5 font-mono text-ink">{tool}</code> on HushPot
        </p>
        {children}
      </div>
    </li>
  );
}
