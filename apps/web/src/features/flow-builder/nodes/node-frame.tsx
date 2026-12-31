"use client";

import clsx from "clsx";
import type { CSSProperties, ReactNode } from "react";
import type { Progress } from "./use-progress";

export type Glow = { color: string; blend?: string; from: "top" | "bottom"; contained?: boolean };

type NodeFrameProps = {
  glow: Glow;
  alwaysLit?: boolean;
  logo: ReactNode;
  title: string;
  maker?: string;
  badge?: string;
  selected: boolean;
  progress: Progress;
  children: ReactNode;
};

const GLOW_SPOTS: Record<Glow["from"], Record<string, string>> = {
  top: { "--glow-edge": "0%", "--glow-haze": "0%" },
  bottom: { "--glow-edge": "100%", "--glow-haze": "100%" },
};

function glowStyle({ color, blend = color, from, contained = false }: Glow): CSSProperties {
  return { "--glow": color, "--glow-alt": blend, ...(contained && { "--glow-spread": "0rem" }), ...GLOW_SPOTS[from] } as CSSProperties;
}

export function NodeFrame({ glow, alwaysLit = false, logo, title, maker, badge, selected, progress, children }: NodeFrameProps) {
  const bright = selected || progress === "active";
  return (
    <span className="relative isolate flex h-full rounded-[0.875rem] text-left">
      <span
        aria-hidden="true"
        className={clsx("glow -z-10", bright ? "opacity-100" : alwaysLit ? "opacity-60" : "opacity-0")}
        style={glowStyle(glow)}
      />
      <span
        className={clsx(
          "flex w-full flex-col rounded-[inherit] border bg-shell/86 bg-clip-padding p-1 pt-0 transition-colors",
          bright ? "border-rim/30" : "border-rim/13",
        )}
      >
        <span className="flex h-8 shrink-0 items-center gap-2 pr-1.5 pl-2">
          {logo}
          <span className="text-sm">{title}</span>
          {maker && <span className="truncate text-xs text-slate">{maker}</span>}
          {badge && <span className="ml-auto shrink-0 rounded-md bg-rim/12 px-1.5 py-0.5 text-xs text-ink">{badge}</span>}
        </span>
        <span className="flex flex-1 flex-col justify-between rounded-[0.6875rem] border border-rim/6 bg-well p-2">
          {children}
        </span>
      </span>
    </span>
  );
}

type NodeIdentityProps = { emblem: ReactNode; title: string; detail: string; port?: ReactNode };

export function NodeIdentity({ emblem, title, detail, port }: NodeIdentityProps) {
  return (
    <span className="flex h-9 items-center gap-2.5 pl-0.5">
      {emblem}
      <span className="grid min-w-0 flex-1">
        <span className="truncate text-sm leading-tight">{title}</span>
        <span className="truncate text-xs leading-tight text-slate">{detail}</span>
      </span>
      {port}
    </span>
  );
}

export function Port({ color, label, trailing = false }: { color: string; label: string; trailing?: boolean }) {
  return (
    <span className={clsx("flex shrink-0 items-center gap-1.5 text-xs text-slate", trailing && "flex-row-reverse")}>
      <span aria-hidden="true" className="size-1.5 rounded-full" style={{ backgroundColor: color }} />
      {label}
    </span>
  );
}

export function NodePlate({ children }: { children: ReactNode }) {
  return (
    <span className="relative isolate flex h-8 items-center gap-2 overflow-hidden rounded-lg bg-paper px-2.5 text-xs text-slate">
      {children}
    </span>
  );
}
