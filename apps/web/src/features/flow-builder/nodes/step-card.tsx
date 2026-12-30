"use client";

import { STEP_TRAITS, type Step } from "@hushpot/domain";
import { CheckIcon, XIcon } from "@phosphor-icons/react";
import clsx from "clsx";
import { motion } from "motion/react";
import { StepLogo } from "@/shared/brand/brand-logo";
import { STEP_BRANDS } from "@/shared/brand/brands";
import { useBuilderStore } from "../builder-store";
import { settlementCopy, stepEmblem, stepTarget, stepTitle } from "../model/step-catalog";
import { AmountPlate } from "./amount-plate";
import { NodeFrame, NodeIdentity, Port } from "./node-frame";
import { useProgress } from "./use-progress";

function PreviewMark({ stepId }: { stepId: string }) {
  const paid = useBuilderStore(({ preview }) => {
    const result = preview?.results.find((entry) => entry.stepId === stepId);
    return result ? result.paid > 0n : null;
  });
  if (paid === null) return null;
  const Mark = paid ? CheckIcon : XIcon;
  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.4 }}
      animate={{ opacity: 1, scale: 1 }}
      className={clsx("ml-auto grid size-5 shrink-0 place-items-center rounded-full text-paper", paid ? "bg-ok" : "bg-stop")}
    >
      <Mark size={12} weight="bold" aria-label={paid ? "Would be paid" : "Would not be paid"} />
    </motion.span>
  );
}

export function StepCard({ step, chainIndex, selected }: { step: Step; chainIndex: number; selected: boolean }) {
  const progress = useProgress(chainIndex);
  const published = useBuilderStore((state) => state.published !== null);
  const { accent, label } = STEP_BRANDS[step.kind];
  return (
    <NodeFrame
      glow={{ color: accent, from: "bottom" }}
      logo={<StepLogo kind={step.kind} size={20} />}
      title={STEP_TRAITS[step.kind].title}
      maker={label}
      badge={settlementCopy(step)?.badge}
      selected={selected}
      progress={progress}
    >
      <NodeIdentity
        emblem={stepEmblem(step, 30)}
        title={stepTitle(step)}
        detail={stepTarget(step)}
        port={<Port color={accent} label={`Step ${chainIndex}`} trailing />}
      />
      <AmountPlate step={step} sealed={published && progress !== "idle"}>
        {progress !== "idle" && <PreviewMark stepId={step.id} />}
      </AmountPlate>
    </NodeFrame>
  );
}
