import clsx from "clsx";
import type { ReactNode } from "react";
import { TokenLogo } from "@/shared/brand/token-logo";
import { SealedAmount } from "@/shared/ui/sealed-amount";

type AmountLineProps = { value: bigint | null; seed: string; prefix?: ReactNode; className?: string };

export function AmountLine({ value, seed, prefix, className }: AmountLineProps) {
  return (
    <span className={clsx("inline-flex shrink-0 items-center gap-2 text-sm", className)}>
      {prefix && <span className="text-xs text-slate">{prefix}</span>}
      <TokenLogo token="cUSDC" size={16} />
      <SealedAmount value={value} seed={seed} />
    </span>
  );
}
