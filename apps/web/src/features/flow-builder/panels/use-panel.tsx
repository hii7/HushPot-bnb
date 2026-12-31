"use client";

import { STEP_TRAITS } from "@hushpot/domain";
import { PlayIcon, SealCheckIcon, SlidersHorizontalIcon } from "@phosphor-icons/react";
import type { ReactNode } from "react";
import { BrandLogo, StepLogo } from "@/shared/brand/brand-logo";
import { STEP_BRANDS } from "@/shared/brand/brands";
import { useBuilderStore } from "../builder-store";
import { EXTRAS, isExtraId } from "../nodes/extras";
import { ExtraEditor } from "./extra-editor";
import { FlowSettings } from "./flow-settings";
import { PreviewPanel } from "./preview-panel";
import { PublishedPanel } from "./published-panel";
import { StepEditor } from "./step-editor";

export type PanelContent = {
  key: string;
  title: string;
  detail: string;
  surface: string;
  emblem: ReactNode;
  body: ReactNode;
};

function RoundIcon({ className, children }: { className: string; children: ReactNode }) {
  return (
    <span aria-hidden="true" className={`grid size-9 shrink-0 place-items-center rounded-full text-paper ${className}`}>
      {children}
    </span>
  );
}

export function usePanel(): PanelContent {
  const steps = useBuilderStore((state) => state.draft.steps);
  const selection = useBuilderStore((state) => state.selection);
  const preview = useBuilderStore((state) => state.preview);
  const published = useBuilderStore((state) => state.published);
  const index = steps.findIndex((step) => step.id === selection);
  const step = steps[index];

  if (published)
    return {
      key: "published",
      title: "Published",
      detail: "Recipients and limits are locked",
      surface: "bg-seal-soft",
      emblem: (
        <RoundIcon className="bg-seal">
          <SealCheckIcon size={20} weight="fill" />
        </RoundIcon>
      ),
      body: <PublishedPanel flowId={published.id} />,
    };
  if (preview)
    return {
      key: "preview",
      title: "Playing on canvas",
      detail: "A rehearsal of one run",
      surface: "bg-ok-soft",
      emblem: (
        <RoundIcon className="bg-ok">
          <PlayIcon size={16} weight="fill" />
        </RoundIcon>
      ),
      body: <PreviewPanel preview={preview} />,
    };
  if (isExtraId(selection)) {
    const { title, detail, surface, partner } = EXTRAS[selection];
    return {
      key: selection,
      title,
      detail,
      surface,
      emblem: <BrandLogo name={partner} size={36} />,
      body: <ExtraEditor id={selection} />,
    };
  }
  if (step) {
    const { surface, label } = STEP_BRANDS[step.kind];
    return {
      key: step.id,
      title: STEP_TRAITS[step.kind].title,
      detail: `${label}, step ${index + 1} of ${steps.length}`,
      surface,
      emblem: <StepLogo kind={step.kind} size={36} />,
      body: <StepEditor step={step} index={index} stepCount={steps.length} />,
    };
  }
  return {
    key: "settings",
    title: "Flow settings",
    detail: "Wallets, pot and timing",
    surface: "bg-shell",
    emblem: (
      <RoundIcon className="bg-ink">
        <SlidersHorizontalIcon size={18} />
      </RoundIcon>
    ),
    body: <FlowSettings />,
  };
}
