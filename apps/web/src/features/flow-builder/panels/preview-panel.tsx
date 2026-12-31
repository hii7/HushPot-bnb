"use client";

import { sumAmounts, type Step, type StepResult } from "@hushpot/domain";
import { AnimatePresence, motion } from "motion/react";
import { useEffect } from "react";
import { Button } from "@/shared/ui/button";
import { useBuilderStore } from "../builder-store";
import type { Preview } from "../model/preview";
import { settlementCopy, stepEmblem, stepTitle } from "../model/step-catalog";
import { AmountLine } from "../nodes/amount-line";
import { PotBar } from "./pot-bar";

const STAGE_MS = 620;

function usePreviewClock(reached: number, last: number) {
  const advance = useBuilderStore((state) => state.advancePreview);
  useEffect(() => {
    if (reached >= last) return;
    const timer = setTimeout(advance, STAGE_MS);
    return () => clearTimeout(timer);
  }, [reached, last, advance]);
}

function PreviewLine({ step, result }: { step: Step; result: StepResult<bigint> }) {
  const paid = result.paid > 0n;
  const shortfall = result.requested > 0n ? "Not paid: not enough left in the pot" : "Not paid: no amount yet";
  const remark = paid ? settlementCopy(step)?.note : shortfall;
  return (
    <motion.li
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-center gap-3 py-2.5 text-sm"
    >
      {stepEmblem(step, 30)}
      <span className="grid min-w-0 flex-1">
        <span className="flex items-center justify-between gap-3">
          <span className="truncate">{stepTitle(step)}</span>
          <AmountLine value={result.paid} seed={step.id} />
        </span>
        {remark && <span className={paid ? "text-xs text-slate" : "text-xs text-stop"}>{remark}</span>}
      </span>
    </motion.li>
  );
}

function PreviewTotals({ preview }: { preview: Preview }) {
  const spent = sumAmounts(preview.results.map((result) => result.paid));
  return (
    <motion.dl initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="grid gap-2 text-sm">
      <div className="flex items-center justify-between gap-4">
        <dt className="text-slate">Would leave the pot</dt>
        <dd>
          <AmountLine value={spent} seed="spent" />
        </dd>
      </div>
      <div className="flex items-center justify-between gap-4">
        <dt className="text-slate">Left in the pot</dt>
        <dd>
          <AmountLine value={preview.potLeft} seed="left" />
        </dd>
      </div>
    </motion.dl>
  );
}

export function PreviewPanel({ preview }: { preview: Preview }) {
  const steps = useBuilderStore((state) => state.draft.steps);
  const closePreview = useBuilderStore((state) => state.closePreview);
  const last = steps.length + 1;
  usePreviewClock(preview.reached, last);
  return (
    <div className="grid gap-4">
      <p className="text-sm text-slate">
        No money moves and nothing is published. Capped steps are shown at their cap.
      </p>
      <div aria-live="polite" className="grid gap-4 rounded-panel border border-rim/6 bg-well p-4">
        <PotBar steps={steps} preview={preview} />
        {preview.reached > 0 && (
          <ol className="-my-1 divide-y divide-line">
            <AnimatePresence initial={false}>
              {steps.slice(0, preview.reached).map((step, index) => {
                const result = preview.results[index];
                return result && <PreviewLine key={step.id} step={step} result={result} />;
              })}
            </AnimatePresence>
          </ol>
        )}
        {preview.reached >= last && (
          <div className="border-t border-line pt-4">
            <PreviewTotals preview={preview} />
          </div>
        )}
      </div>
      <Button variant="secondary" onClick={closePreview}>
        Back to editing
      </Button>
    </div>
  );
}
