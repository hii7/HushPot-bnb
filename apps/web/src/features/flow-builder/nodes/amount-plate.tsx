"use client";

import { STEP_TRAITS, type Step } from "@hushpot/domain";
import clsx from "clsx";
import { motion } from "motion/react";
import type { ReactNode } from "react";
import { BrandLogo } from "@/shared/brand/brand-logo";
import { NavyBackdrop } from "@/shared/brand/navy-backdrop";
import { TokenLogo } from "@/shared/brand/token-logo";
import { glide } from "@/shared/motion/transitions";
import { SealedAmount } from "@/shared/ui/sealed-amount";
import { NodePlate } from "./node-frame";

const RULE_WORDS: Record<Step["rule"], string> = { fixed: "Fixed", capped: "Up to" };

function SealCover() {
  return (
    <motion.span
      aria-hidden="true"
      className="absolute inset-0 -z-10 origin-left"
      initial={{ scaleX: 0 }}
      animate={{ scaleX: 1 }}
      transition={glide}
    >
      <NavyBackdrop />
    </motion.span>
  );
}

function MainnetMark() {
  return (
    <span className="ml-auto flex min-w-0 items-center gap-1">
      <BrandLogo name="bnb" size={16} />
      <span className="truncate">Mainnet</span>
    </span>
  );
}

export function AmountPlate({ step, sealed, children }: { step: Step; sealed: boolean; children: ReactNode }) {
  if (step.limit <= 0n)
    return (
      <NodePlate>
        <TokenLogo token="cUSDC" size={16} />
        <span className="text-stop">No amount yet</span>
      </NodePlate>
    );
  return (
    <NodePlate>
      {sealed && <SealCover />}
      <span className={clsx("flex rounded-full transition-shadow", sealed && "bg-white ring-1 ring-white")}>
        <TokenLogo token="cUSDC" size={16} />
      </span>
      <span className={clsx("flex shrink-0 items-baseline gap-1.5 transition-colors", sealed && "text-white")}>
        {RULE_WORDS[step.rule]}
        <SealedAmount
          value={sealed ? null : step.limit}
          seed={step.id}
          onNavy={sealed}
          className={clsx("text-sm", !sealed && "text-ink")}
        />
      </span>
      {children}
      {STEP_TRAITS[step.kind].network === "BNB Chain mainnet" && !children && <MainnetMark />}
    </NodePlate>
  );
}
