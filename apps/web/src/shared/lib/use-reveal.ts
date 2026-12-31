"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type Opener = () => Promise<boolean>;

export function useReveal(open: Opener) {
  const [revealed, setRevealed] = useState(false);
  const [opening, setOpening] = useState(false);
  const attempt = useRef(0);

  useEffect(
    () => () => {
      attempt.current += 1;
      setRevealed(false);
      setOpening(false);
    },
    [],
  );

  const reveal = useCallback(
    async (next: boolean): Promise<boolean> => {
      const current = ++attempt.current;
      if (!next) {
        setOpening(false);
        setRevealed(false);
        return false;
      }
      setOpening(true);
      const opened = await open();
      if (current !== attempt.current) return false;
      setOpening(false);
      setRevealed(opened);
      return opened;
    },
    [open],
  );

  return { revealed, opening, reveal };
}
