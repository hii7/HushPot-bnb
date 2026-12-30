import type { TokenSymbol } from "@hushpot/domain";
import clsx from "clsx";
import { TokenLogo } from "@/shared/brand/token-logo";

const PORTS: readonly { token: TokenSymbol; position: string }[] = [
  { token: "USDC", position: "top-0 left-1/2 xl:top-1/2 xl:left-0" },
  { token: "cUSDC", position: "top-full left-1/2 xl:top-1/2 xl:left-full" },
];

export function BridgeRail() {
  return (
    <div aria-hidden="true" className="absolute inset-0 xl:top-[5.75rem] xl:bottom-auto xl:h-20">
      <svg className="absolute inset-y-0 left-0 hidden size-full text-seal xl:block">
        <line x1="0" y1="50%" x2="100%" y2="50%" stroke="currentColor" strokeWidth="2" className="animate-flow-dash" />
      </svg>
      {PORTS.map(({ token, position }) => (
        <span
          key={token}
          className={clsx(
            "absolute grid size-11 -translate-1/2 place-items-center rounded-full bg-paper shadow-node ring-1 ring-ink/10",
            position,
          )}
        >
          <TokenLogo token={token} size={28} />
        </span>
      ))}
    </div>
  );
}
