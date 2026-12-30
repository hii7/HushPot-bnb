import { useReducedMotion } from "motion/react";
import { useEffect } from "react";
import { useBuilderStore } from "./builder-store";

const FIRST_SEAL_MS = 650;
const NEXT_SEAL_MS = 340;
const REST_MS = 900;

export function useSealing(onSealed: () => void) {
  const publishedId = useBuilderStore((state) => state.published?.id ?? null);
  const sealed = useBuilderStore((state) => state.sealed);
  const last = useBuilderStore((state) => state.draft.steps.length + 1);
  const sealNext = useBuilderStore((state) => state.sealNext);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (publishedId === null || sealed > last) return;
    const pause = sealed === 0 ? FIRST_SEAL_MS : sealed === last ? REST_MS : NEXT_SEAL_MS;
    const timer = setTimeout(
      () => {
        sealNext();
        if (sealed === last) onSealed();
      },
      reduced ? 0 : pause,
    );
    return () => clearTimeout(timer);
  }, [publishedId, sealed, last, reduced, sealNext, onSealed]);
}
