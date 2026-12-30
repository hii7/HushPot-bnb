import clsx from "clsx";
import type { ReactNode } from "react";

type SectionHeadingProps = { title: ReactNode; children: ReactNode; onDark?: boolean; className?: string };

export function SectionHeading({ title, children, onDark = false, className }: SectionHeadingProps) {
  return (
    <div className={clsx("mx-auto grid max-w-[48rem] justify-items-center gap-4 text-center", className)}>
      <h2 data-part="heading" className={clsx("landing-headline", onDark && "text-white")}>{title}</h2>
      <p data-part="lead" className={clsx("max-w-[30em] text-lead text-pretty", onDark ? "text-white/65" : "text-ink/70")}>{children}</p>
    </div>
  );
}
