"use client";

import type { AmountRule, Step } from "@hushpot/domain";
import { SegmentedControl } from "@/shared/ui/segmented-control";
import { useBuilderStore } from "../builder-store";
import { AmountField } from "../fields/amount-field";
import { privacyOverride } from "../model/step-catalog";
import { describeViewers } from "../model/visibility-copy";

const RULES: readonly { value: AmountRule; label: string }[] = [
  { value: "fixed", label: "Fixed amount" },
  { value: "capped", label: "Agent fills it in" },
];

const RULE_COPY: Record<AmountRule, { field: string; explain: string }> = {
  fixed: { field: "Amount", explain: "You set it once. Every run sends the same amount." },
  capped: { field: "Up to", explain: "Your agent enters the amount each run. Anything above your cap pays 0." },
};

export function AmountEditor({ step }: { step: Step }) {
  const accountant = useBuilderStore((state) => state.draft.accountant);
  const changeStep = useBuilderStore((state) => state.changeStep);
  const { field, explain } = RULE_COPY[step.rule];

  const privacy: Record<AmountRule, string> = {
    fixed: `Who can see it: ${describeViewers("fixed-amount", { accountant }).toLowerCase()}.`,
    capped: `Who can see the cap: ${describeViewers("step-cap", { accountant }).toLowerCase()}. The amount paid is visible to ${describeViewers("capped-amount", { accountant }).toLowerCase()}.`,
  };

  return (
    <div className="grid gap-4">
      <div className="grid gap-2">
        <SegmentedControl
          label="How the amount is set"
          options={RULES}
          value={step.rule}
          onChange={(rule) => changeStep({ ...step, rule })}
        />
        <p className="text-xs text-slate">{explain}</p>
      </div>
      <AmountField
        label={field}
        value={step.limit}
        onChange={(limit) => changeStep({ ...step, limit })}
        hint={privacyOverride(step) ?? privacy[step.rule]}
      />
    </div>
  );
}
