import { BrandLogo } from "@/shared/brand/brand-logo";
import { NETWORK_NAME } from "../copy/network";

export function NetworkTag() {
  return (
    <span className="inline-flex h-8 items-center gap-2 rounded-full bg-paper pr-3 pl-1.5 text-xs text-ink ring-1 ring-line">
      <BrandLogo name="bnb" size={20} />
      {NETWORK_NAME}
    </span>
  );
}
