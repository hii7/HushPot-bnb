"use client";

import { STEP_TRAITS, type Step } from "@hushpot/domain";
import { ArrowRightIcon, EyeSlashIcon } from "@phosphor-icons/react";
import { useRouter } from "next/navigation";
import type { CSSProperties } from "react";
import { BrandLogo, StepLogo } from "@/shared/brand/brand-logo";
import { BRANDS, STEP_BRANDS } from "@/shared/brand/brands";
import { Button } from "@/shared/ui/button";
import { useBuilderStore } from "../builder-store";
import type { FlowTemplate } from "../model/examples";
import { Port } from "../nodes/node-frame";

const RULE_WORDS: Record<Step["rule"], string> = { fixed: "You set it", capped: "Agent fills it in" };

function MiniStep({ step }: { step: Step }) {
  const { accent } = STEP_BRANDS[step.kind];
  return (
    <li className="flex h-11 items-center gap-2.5 rounded-control border border-rim/10 bg-shell/90 px-2.5 text-sm">
      <StepLogo kind={step.kind} size={22} />
      <span className="truncate">{step.label}</span>
      <span className="ml-auto">
        <Port color={accent} label={RULE_WORDS[step.rule]} trailing />
      </span>
    </li>
  );
}

function auraOf(steps: readonly Step[]): CSSProperties {
  const first = steps[0]?.kind ?? "pay";
  const last = steps.at(-1)?.kind ?? first;
  return {
    "--aura": STEP_BRANDS[first].accent,
    "--aura-alt": last === first ? "#5aa9ff" : STEP_BRANDS[last].accent,
  } as CSSProperties;
}

export function TemplateCard({ template }: { template: FlowTemplate }) {
  const { draft, purpose, hidden } = template;
  const router = useRouter();
  const startFrom = useBuilderStore((state) => state.startFrom);
  const kinds = [...new Set(draft.steps.map(({ kind }) => STEP_TRAITS[kind].title))];

  function use() {
    startFrom(draft);
    router.push("/flows/new");
  }

  return (
    <article className="flex h-full flex-col rounded-[0.875rem] border border-rim/13 bg-shell p-1 pt-0">
      <header className="flex h-11 items-center gap-2 px-3">
        <span aria-hidden="true" className="size-1.5 rounded-full bg-ink" />
        <span className="truncate text-sm text-slate">{kinds.join(", ")}</span>
        <span className="ml-auto flex shrink-0 items-center gap-1.5 text-xs">
          <BrandLogo name="zama" size={18} />
          {BRANDS.zama.label}
        </span>
      </header>
      <div className="template-aura flex flex-1 flex-col gap-6 rounded-[0.6875rem] border border-rim/6 bg-well p-4" style={auraOf(draft.steps)}>
        <ol className="grid gap-1.5">
          {draft.steps.map((step) => (
            <MiniStep key={step.id} step={step} />
          ))}
        </ol>
        <div className="mt-auto grid gap-1.5">
          <h2 className="text-title">{draft.name}</h2>
          <p className="text-sm text-pretty text-ink/80">{purpose}</p>
        </div>
      </div>
      <footer className="grid gap-4 p-3">
        <p className="flex gap-2 text-sm text-pretty text-slate">
          <EyeSlashIcon size={18} aria-hidden="true" className="mt-px shrink-0 text-seal" />
          {hidden}
        </p>
        <div className="flex items-center justify-between gap-3">
          <span className="text-xs text-slate">At most every {draft.intervalDays} days</span>
          <Button data-tour="use-template" aria-label={`Use template: ${draft.name}`} onClick={use}>
            Use template
            <ArrowRightIcon size={16} />
          </Button>
        </div>
      </footer>
    </article>
  );
}
