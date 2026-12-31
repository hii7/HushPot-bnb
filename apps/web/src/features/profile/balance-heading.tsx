import type { ReactNode } from "react";
import type { TokenSymbol } from "@hushpot/domain";
import { TokenLogo } from "@/shared/brand/token-logo";

type BalanceHeadingProps = { id: string; token: TokenSymbol; title: string; children: ReactNode };

export function BalanceHeading({ id, token, title, children }: BalanceHeadingProps) {
  return (
    <div className="flex h-11 items-center justify-between gap-3">
      <div className="flex items-center gap-3">
        <span className="grid size-11 place-items-center rounded-full bg-paper">
          <TokenLogo token={token} size={38} />
        </span>
        <h2 id={id} className="text-lg">
          {title}
        </h2>
      </div>
      {children}
    </div>
  );
}
