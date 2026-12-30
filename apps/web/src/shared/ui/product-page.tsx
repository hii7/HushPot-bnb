import type { ReactNode } from "react";

export function ProductPage({ children }: { children: ReactNode }) {
  return (
    <div className="-mb-28 min-h-[calc(100dvh-4rem)] bg-page pb-32 md:-mb-20 md:pb-24">
      <div className="page-width">{children}</div>
    </div>
  );
}
