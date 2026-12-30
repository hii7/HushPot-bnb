import { ProhibitIcon } from "@phosphor-icons/react";
import { STEP_TRAITS, type Step, type StepResult } from "@hushpot/domain";
import { SealedAmount } from "@/shared/ui/sealed-amount";
import { StatusLabel } from "@/shared/ui/status-label";
import { LabelledCell } from "../ui/labelled-cell";
import { StepFace } from "../ui/step-face";
import { StepTarget } from "../ui/step-target";
import { RECEIPT_GRID } from "./receipt-grid";
import { StepProgress } from "./step-progress";
import { canReadPaid, canReadRequested, type ReceiptView } from "./viewers";

type ReceiptLineProps = {
  step: Step;
  position: number;
  result: StepResult;
  view: ReceiptView;
};

export function ReceiptLine({ step, position, result, view }: ReceiptLineProps) {
  const named = view.viewer === "owner";
  const paidIsReadable = canReadPaid(view, step);
  const visiblyUnpaid = paidIsReadable && result.paid === 0n;
  return (
    <li className={`${RECEIPT_GRID} border-t border-line py-5`}>
      <div className="mb-1 flex min-w-0 items-center gap-3 lg:mb-0">
        <StepFace step={step} named={named} />
        <div className="grid min-w-0 gap-0.5">
          <span className="truncate">
            {named ? step.label : `Step ${position}, ${STEP_TRAITS[step.kind].title.toLowerCase()}`}
          </span>
          <StepTarget step={step} />
        </div>
      </div>
      <LabelledCell label="Requested" className="lg:justify-end">
        <SealedAmount
          value={canReadRequested(view, step) ? result.requested : null}
          seed={`requested-${step.id}`}
          showToken={false}
        />
      </LabelledCell>
      <LabelledCell label="Paid" className="lg:justify-end">
        <SealedAmount value={paidIsReadable ? result.paid : null} seed={`paid-${step.id}`} showToken={false} />
      </LabelledCell>
      <LabelledCell label="Progress" className="lg:justify-end">
        {visiblyUnpaid ? (
          <StatusLabel tone="stop">Not paid</StatusLabel>
        ) : (
          <StepProgress kind={step.kind} progress={result.progress} />
        )}
      </LabelledCell>
      {visiblyUnpaid && (
        <p className="flex items-start gap-2 mt-1 rounded-control bg-stop-soft px-3 py-2.5 text-sm text-stop lg:col-span-full">
          <ProhibitIcon size={18} aria-hidden="true" className="mt-px shrink-0" />
          Not paid: above the limit or not enough in the pot
        </p>
      )}
    </li>
  );
}
