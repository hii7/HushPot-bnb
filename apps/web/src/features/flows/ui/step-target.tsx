import { stepRecipient, type SealedStep } from "@hushpot/domain";
import clsx from "clsx";
import { stepTarget } from "../copy/steps";

export function StepTarget({ step, className }: { step: SealedStep; className?: string }) {
  return (
    <span className={clsx("block text-slate", stepRecipient(step) ? "font-mono text-xs" : "text-sm", className)}>
      {stepTarget(step)}
    </span>
  );
}
