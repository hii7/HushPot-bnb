import clsx from "clsx";
import type { ReactNode } from "react";

export function NavyPanel({ className, children }: { className?: string; children?: ReactNode }) {
  return <div className={clsx("relative isolate overflow-hidden bg-seal-deep text-white", className)}>{children}</div>;
}
