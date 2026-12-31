import type { SealedStep } from "@hushpot/domain";
import clsx from "clsx";
import { STEP_BRANDS } from "@/shared/brand/brands";
import { TextField } from "@/shared/ui/field";
import { StepFace } from "../ui/step-face";
import { StepTarget } from "../ui/step-target";
import { TokenAmount } from "../ui/token-amount";

type RunStepFieldProps = {
  step: SealedStep;
  focused: boolean;
  value: string;
  error?: string;
  onChange: (value: string) => void;
};

function StepName({ step }: { step: SealedStep }) {
  return (
    <span className="flex min-w-0 items-center gap-3">
      <StepFace step={step} size={36} />
      <span className="grid min-w-0">
        <span className="truncate">{step.label}</span>
        <StepTarget step={step} />
      </span>
    </span>
  );
}

export function RunStepField({ step, focused, value, error, onChange }: RunStepFieldProps) {
  if (step.rule === "fixed") {
    return (
      <li className="flex items-center justify-between gap-4 rounded-panel px-4 py-2.5 ring-1 ring-line">
        <StepName step={step} />
        <span className="grid justify-items-end gap-0.5 text-sm">
          <TokenAmount value={null} seed={`limit-${step.id}`} logoSize={16} />
          <span className="text-xs text-slate">Fixed amount</span>
        </span>
      </li>
    );
  }
  return (
    <li className={clsx("grid gap-3 rounded-panel p-1", STEP_BRANDS[step.kind].surface)}>
      <div className="grid gap-3 rounded-panel bg-paper p-3">
        <StepName step={step} />
        <TextField
          label={`Amount for ${step.label}`}
          hint="Above your limit, or more than the pot holds, this step is paid 0."
          suffix="cUSDC"
          inputMode="decimal"
          data-autofocus={focused || undefined}
          value={value}
          error={error}
          onChange={(event) => onChange(event.target.value)}
        />
      </div>
    </li>
  );
}
