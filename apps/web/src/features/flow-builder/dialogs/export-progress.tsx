import type { PublishStage } from "@hushpot/application";
import { CheckCircleIcon, CircleIcon, CircleNotchIcon } from "@phosphor-icons/react";
import clsx from "clsx";

const STAGES: readonly { stage: PublishStage; label: string; hint: string }[] = [
  { stage: "encrypting", label: "Encrypt the amounts", hint: "Up to 20 seconds, or instant after a dry run" },
  { stage: "creating", label: "Publish the flow to BSC testnet", hint: "Confirm in your wallet" },
  { stage: "funding", label: "Fill the pot", hint: "Confirm in your wallet, and sign if it asks" },
];

export function ExportProgress({ stage }: { stage: PublishStage | null }) {
  const reached = STAGES.findIndex((entry) => entry.stage === stage);
  return (
    <ol aria-live="polite" className="grid gap-3 rounded-panel bg-seal-soft p-5">
      {STAGES.map(({ label, hint }, index) => (
        <li key={label} className={clsx("flex items-start gap-3 text-sm", index > reached && "text-faint")}>
          {index < reached && <CheckCircleIcon size={20} weight="fill" className="shrink-0 text-ok" />}
          {index === reached && <CircleNotchIcon size={20} className="shrink-0 animate-spin text-seal" />}
          {index > reached && <CircleIcon size={20} className="shrink-0" />}
          <span className="grid">
            {label}
            {index === reached && <span className="text-xs text-slate">{hint}</span>}
          </span>
        </li>
      ))}
      <li className="flex items-start gap-3 text-sm text-faint">
        <CircleIcon size={20} className="shrink-0" />
        MCP server ready
      </li>
    </ol>
  );
}
