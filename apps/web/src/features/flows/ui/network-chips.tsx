import { STEP_TRAITS, type SealedStep } from "@hushpot/domain";
import { BrandLogo } from "@/shared/brand/brand-logo";

export function NetworkChips({ steps }: { steps: readonly SealedStep[] }) {
  const networks = [...new Set(steps.map((step) => STEP_TRAITS[step.kind].network))];
  return networks.map((network) => (
    <span
      key={network}
      className="inline-flex h-8 items-center gap-2 rounded-full bg-paper pr-3 pl-1.5 text-xs text-ink ring-1 ring-line"
    >
      <BrandLogo name="bnb" size={20} />
      {network}
    </span>
  ));
}
