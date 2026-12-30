import clsx from "clsx";
import type { ReactNode } from "react";

type GlassPaneProps = { id: string; place: string; tilt: string; delay?: number; children: ReactNode };

export function GlassPane({ id, place, tilt, delay = 0, children }: GlassPaneProps) {
  return (
    <div
      data-part="pane"
      data-pane={id}
      className={clsx("absolute animate-drift", place)}
      style={{ animationDelay: `${delay}s` }}
    >
      <div
        className="animate-pane rounded-2xl border border-white/35 bg-[#4a5dbb]/75 p-4 text-white shadow-[0_24px_60px_-18px_rgb(14_31_110/0.7)] backdrop-blur-md"
        style={{ transform: `perspective(900px) ${tilt}`, animationDelay: `${0.35 - delay * 0.12}s` }}
      >
        {children}
      </div>
    </div>
  );
}
