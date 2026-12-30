"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function LandingMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let active = true;
    let stop: (() => void) | undefined;
    void import("./choreography").then(({ choreograph }) => {
      if (active && root.current) stop = choreograph(root.current);
    });
    return () => {
      active = false;
      stop?.();
    };
  }, []);

  return (
    <div ref={root} className="relative">
      {children}
    </div>
  );
}
