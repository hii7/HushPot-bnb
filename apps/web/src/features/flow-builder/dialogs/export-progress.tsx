import type { PublishStage } from "@hushpot/application";
import { CheckCircleIcon, CircleIcon, CircleNotchIcon } from "@phosphor-icons/react";
import clsx from "clsx";

const ROWS = ["Seal the strategy and amounts", "Publish the flow and fill the pot", "MCP server ready"];

const PROGRESS: Record<PublishStage, { row: number; hint: string }> = {
  encrypting: { row: 0, hint: "Up to 40 seconds. Your wallet may ask for one free signature to check your balance" },
  "confirming-once": { row: 1, hint: "Confirm once in your wallet. The first time, it may offer a smart account, which makes one confirmation possible" },
  creating: { row: 1, hint: "Your wallet asks separately. First, publish the flow" },
  funding: { row: 1, hint: "Now confirm the pot" },
  approving: { row: 1, hint: "Last one, approve the first run" },
};

export function ExportProgress({ stage }: { stage: PublishStage | null }) {
  const { row, hint } = PROGRESS[stage ?? "encrypting"];
  return (
    <ol aria-live="polite" className="grid gap-3 rounded-panel bg-seal-soft p-5">
      {ROWS.map((label, index) => (
        <li key={label} className={clsx("flex items-start gap-3 text-sm", index > row && "text-faint")}>
          {index < row && <CheckCircleIcon size={20} weight="fill" className="shrink-0 text-ok" />}
          {index === row && <CircleNotchIcon size={20} className="shrink-0 animate-spin text-seal" />}
          {index > row && <CircleIcon size={20} className="shrink-0" />}
          <span className="grid">
            {label}
            {index === row && <span className="text-xs text-slate">{hint}</span>}
          </span>
        </li>
      ))}
    </ol>
  );
}
