import { EyeSlashIcon, LightningIcon, PencilSimpleLineIcon, type Icon } from "@phosphor-icons/react";
import { STEP_TRAITS, type AmountRule, type SealedStep } from "@hushpot/domain";
import clsx from "clsx";
import { StepLogo } from "@/shared/brand/brand-logo";
import { STEP_BRANDS } from "@/shared/brand/brands";
import { NETWORK_NAME } from "../copy/network";
import { AMOUNT_RULES, SETTLEMENTS } from "../copy/steps";
import { StepFace } from "../ui/step-face";
import { StepTarget } from "../ui/step-target";
import { TokenAmount } from "../ui/token-amount";

type StepItemProps = { step: SealedStep; flowId: number; revealed: boolean };

const RULE_ICONS: Record<AmountRule, Icon> = { fixed: EyeSlashIcon, capped: PencilSimpleLineIcon };

export function StepItem({ step, flowId, revealed }: StepItemProps) {
  const { title, settlement } = STEP_TRAITS[step.kind];
  const { surface } = STEP_BRANDS[step.kind];
  const copy = AMOUNT_RULES[step.rule];
  const RuleIcon = RULE_ICONS[step.rule];
  return (
    <li className="group relative flex gap-4 pb-4 last:pb-0 sm:gap-5">
      <span
        aria-hidden="true"
        className={clsx("absolute top-12 bottom-0 left-6 w-1.5 -translate-x-1/2 group-last:hidden", surface)}
      />
      <span className={clsx("grid size-12 shrink-0 place-items-center rounded-panel", surface)}>
        <StepLogo kind={step.kind} size={30} />
      </span>
      <div className="grid min-w-0 flex-1 gap-4 rounded-panel p-4 ring-1 ring-line">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
          <div className="flex min-w-0 items-center gap-3">
            <StepFace step={step} />
            <div className="min-w-0">
              <h3 className="text-lg leading-snug">
                <span className="sr-only">{title}: </span>
                {step.label}
              </h3>
              <StepTarget step={step} />
            </div>
          </div>
          <p className="flex items-center gap-4 max-sm:w-full max-sm:justify-between sm:grid sm:justify-items-end sm:gap-0.5">
            <span className="text-xs text-slate">{copy.amount}</span>
            <TokenAmount value={revealed ? step.limit : null} seed={`limit-${flowId}-${step.id}`} />
          </p>
        </div>
        <ul className="flex flex-wrap gap-x-5 gap-y-1.5 border-t border-line pt-3 text-xs text-slate">
          <li className="flex items-start gap-1.5">
            <RuleIcon size={15} aria-hidden="true" className="mt-0.5 shrink-0" />
            {copy.rule}
          </li>
          <li className="flex items-start gap-1.5">
            <LightningIcon size={15} aria-hidden="true" className="mt-0.5 shrink-0" />
            {SETTLEMENTS[settlement]}, on {NETWORK_NAME}
          </li>
        </ul>
      </div>
    </li>
  );
}
