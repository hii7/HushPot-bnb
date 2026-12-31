import { MAX_STEPS } from "@hushpot/domain";
import { useBuilderStore } from "../builder-store";

export function usePaletteState() {
  const used = useBuilderStore((state) => state.draft.steps.length);
  const published = useBuilderStore((state) => state.published !== null);
  const full = used >= MAX_STEPS;
  return { full, published, used, usage: `${used} of ${MAX_STEPS} steps used` };
}
