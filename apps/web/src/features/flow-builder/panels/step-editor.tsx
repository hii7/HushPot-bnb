"use client";

import type { Step } from "@hushpot/domain";
import { ArrowDownIcon, ArrowUpIcon, InfoIcon, TrashIcon } from "@phosphor-icons/react";
import { TokenLogo } from "@/shared/brand/token-logo";
import { Button } from "@/shared/ui/button";
import { TextField } from "@/shared/ui/field";
import { useBuilderStore } from "../builder-store";
import { destinationTitle, renderStepFields, settlementCopy, stepEmblem } from "../model/step-catalog";
import { AmountEditor } from "./amount-editor";
import { PanelCard } from "./panel-card";

export function StepEditor({ step, index, stepCount }: { step: Step; index: number; stepCount: number }) {
  const changeStep = useBuilderStore((state) => state.changeStep);
  const reorderStep = useBuilderStore((state) => state.reorderStep);
  const removeStep = useBuilderStore((state) => state.removeStep);
  const settlement = settlementCopy(step);
  return (
    <div className="grid gap-3">
      <PanelCard title={destinationTitle(step)} emblem={stepEmblem(step, 28)}>
        <TextField
          label="Label"
          value={step.label}
          maxLength={32}
          onChange={(event) => changeStep({ ...step, label: event.target.value })}
          hint="Only you see this name. Your agent sees the address."
        />
        {renderStepFields(step, changeStep)}
      </PanelCard>
      <PanelCard title="How much" emblem={<TokenLogo token="cUSDC" size={26} />}>
        <AmountEditor step={step} />
      </PanelCard>
      {settlement && (
        <p className="flex gap-2.5 rounded-panel bg-seal-soft p-4 text-sm text-ink">
          <InfoIcon size={18} weight="fill" className="mt-px shrink-0 text-seal" />
          {settlement.explain}
        </p>
      )}
      <div className="grid grid-cols-2 gap-2 pt-1">
        <Button
          variant="secondary"
          className="px-3!"
          icon={<ArrowUpIcon size={16} />}
          disabled={index === 0}
          onClick={() => reorderStep(step.id, index - 1)}
        >
          Move earlier
        </Button>
        <Button
          variant="secondary"
          className="px-3!"
          icon={<ArrowDownIcon size={16} />}
          disabled={index === stepCount - 1}
          onClick={() => reorderStep(step.id, index + 1)}
        >
          Move later
        </Button>
        <Button
          variant="danger"
          className="col-span-2"
          icon={<TrashIcon size={16} />}
          onClick={() => removeStep(step.id)}
        >
          Remove step
        </Button>
      </div>
    </div>
  );
}
