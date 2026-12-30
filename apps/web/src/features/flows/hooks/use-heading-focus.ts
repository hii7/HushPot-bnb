"use client";

import { useEffect, useRef, type RefObject } from "react";

export function useHeadingFocus(change: string | null): RefObject<HTMLHeadingElement | null> {
  const heading = useRef<HTMLHeadingElement>(null);
  const previous = useRef(change);

  useEffect(() => {
    const settled = previous.current !== null && previous.current !== change;
    previous.current = change;
    if (settled && document.activeElement === document.body) heading.current?.focus({ preventScroll: true });
  }, [change]);

  return heading;
}
