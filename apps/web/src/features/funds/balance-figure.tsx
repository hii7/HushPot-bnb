import clsx from "clsx";
import type { Ref } from "react";
import type { TokenSymbol } from "@hushpot/domain";
import { SealedAmount } from "@/shared/ui/sealed-amount";
import { Skeleton } from "@/shared/ui/skeleton";

export const FIGURE_TEXT = "text-[clamp(2.75rem,4.4vw,3.75rem)] leading-none tracking-[-0.055em]";

type BalanceFigureProps = {
  ref: Ref<HTMLSpanElement>;
  loaded: boolean;
  value: bigint | null;
  seed: string;
  token: TokenSymbol;
  onNavy?: boolean;
  dimmed?: boolean;
};

export function BalanceFigure({
  ref,
  loaded,
  value,
  seed,
  token,
  onNavy = false,
  dimmed = false,
}: BalanceFigureProps) {
  return (
    <p className={clsx("flex h-20 items-center", FIGURE_TEXT)}>
      <span ref={ref} className={clsx("flex", dimmed && "opacity-25 transition-opacity duration-300")}>
        {loaded ? (
          <SealedAmount value={value} seed={seed} token={token} showToken={false} onNavy={onNavy} />
        ) : (
          <span className={clsx(onNavy && "opacity-25")}>
            <Skeleton className="h-12 w-52" />
          </span>
        )}
      </span>
    </p>
  );
}
