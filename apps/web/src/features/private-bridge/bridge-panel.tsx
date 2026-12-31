import type { ReactNode } from "react";
import { BridgeDesk } from "./bridge-desk";
import { BRIDGE_FACTS } from "./copy";

export function BridgePanel({ onward }: { onward: ReactNode }) {
  return (
    <div className="grid gap-3">
      <BridgeDesk onward={onward} />
      <dl className="grid gap-3 rounded-panel border border-rim/6 bg-well p-4 text-sm">
        {BRIDGE_FACTS.map(({ title, text }) => (
          <div key={title} className="grid gap-0.5">
            <dt>{title}</dt>
            <dd className="text-pretty text-slate">{text}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
