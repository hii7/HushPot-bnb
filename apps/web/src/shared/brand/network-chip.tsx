import clsx from "clsx";
import { BrandLogo } from "./brand-logo";

export function NetworkChip({ className }: { className?: string }) {
  return (
    <span
      className={clsx(
        "inline-flex h-10 items-center gap-2 rounded-full bg-paper pr-3.5 pl-1.5 text-sm text-ink ring-1 ring-line",
        className,
      )}
    >
      <BrandLogo name="bnb" size={28} />
      BSC testnet
    </span>
  );
}
