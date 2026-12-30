import clsx from "clsx";
import type { ReactNode } from "react";

export type StatusTone = "ok" | "warn" | "stop" | "seal" | "neutral";

const TONES: Record<StatusTone, string> = {
  ok: "bg-ok-soft text-ok",
  warn: "bg-warn-soft text-warn",
  stop: "bg-stop-soft text-stop",
  seal: "bg-seal-soft text-seal",
  neutral: "bg-mist text-slate",
};

export function StatusLabel({ tone, children }: { tone: StatusTone; children: ReactNode }) {
  return (
    <span className={clsx("inline-flex h-6 items-center rounded-full px-2.5 text-xs whitespace-nowrap", TONES[tone])}>
      {children}
    </span>
  );
}
