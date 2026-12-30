"use client";

import { useEffect, useRef, type RefObject } from "react";

export function usePresence(): RefObject<boolean> {
  const present = useRef(false);

  useEffect(() => {
    present.current = true;
    return () => {
      present.current = false;
    };
  }, []);

  return present;
}
