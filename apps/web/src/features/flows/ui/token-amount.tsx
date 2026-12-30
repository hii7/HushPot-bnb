import clsx from "clsx";
import { TokenLogo } from "@/shared/brand/token-logo";
import { SealedAmount } from "@/shared/ui/sealed-amount";

type TokenAmountProps = {
  value: bigint | null;
  seed: string;
  logoSize?: number;
  onNavy?: boolean;
  className?: string;
};

export function TokenAmount({ value, seed, logoSize = 18, onNavy = false, className }: TokenAmountProps) {
  return (
    <span className={clsx("inline-flex items-center gap-[0.5em] whitespace-nowrap", className)}>
      <span className={clsx("inline-flex rounded-full", onNavy && "bg-white p-0.5")}>
        <TokenLogo token="cUSDC" size={logoSize} />
      </span>
      <SealedAmount value={value} seed={seed} onNavy={onNavy} />
    </span>
  );
}
