import { useLayoutEffect, useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";

type LayerProps = { host: HTMLElement; children: ReactNode };

function TopLayer({ children }: { children: ReactNode }) {
  const layer = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => layer.current?.showPopover(), []);
  return (
    <div
      ref={layer}
      popover="manual"
      className="pointer-events-none fixed inset-0 m-0 size-full max-h-none max-w-none overflow-visible border-0 bg-transparent p-0 text-ink"
    >
      {children}
    </div>
  );
}

export function Layer({ host, children }: LayerProps) {
  if (host !== document.body) return createPortal(<TopLayer>{children}</TopLayer>, host);
  return createPortal(<div className="pointer-events-none fixed inset-0 z-40">{children}</div>, host);
}
