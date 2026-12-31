import { needsSettling, type Flow, type Run } from "@hushpot/domain";
import { Logo } from "@/shared/ui/logo";
import { NetworkChips } from "../ui/network-chips";
import { NOTCHED } from "./paper-edges";
import { formatReceiptTime, ReceiptFacts } from "./receipt-facts";
import { RECEIPT_GRID } from "./receipt-grid";
import { ReceiptLine } from "./receipt-line";
import { ReceiptTotal } from "./receipt-total";
import { SettleCard } from "./settle-card";
import { TransactionLink } from "./transaction-link";
import type { ReceiptView } from "./viewers";

type ReceiptPaperProps = { flow: Flow; run: Run; view: ReceiptView; canSettle: boolean };

export function ReceiptPaper({ flow, run, view, canSettle }: ReceiptPaperProps) {
  const resultByStep = new Map(run.results.map((result) => [result.stepId, result]));
  return (
    <article className="mx-auto w-full max-w-[52rem] text-ink drop-shadow-[0_24px_32px_rgb(8_18_70/0.35)]">
      <div style={NOTCHED.bottom} className="grid gap-7 rounded-t-[1.5rem] bg-paper px-5 pt-7 pb-8 sm:px-10 sm:pt-9">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Logo />
          <NetworkChips steps={flow.steps} />
        </div>
        <div className="grid gap-1">
          <h2 className="text-title">{flow.name}</h2>
          <p className="text-sm text-slate">
            Run {run.id}, {formatReceiptTime(run.startedAt)}
          </p>
        </div>
        <ReceiptFacts flow={flow} run={run} />
        <div>
          <div aria-hidden="true" className={`${RECEIPT_GRID} pb-2.5 text-xs text-slate max-lg:hidden`}>
            <span>Step</span>
            <span className="text-right">Requested</span>
            <span className="text-right">Paid</span>
            <span className="text-right">Progress</span>
          </div>
          <ol>
            {flow.steps.map((step, index) => {
              const result = resultByStep.get(step.id);
              return (
                result && <ReceiptLine key={step.id} step={step} position={index + 1} result={result} view={view} />
              );
            })}
          </ol>
        </div>
        {canSettle && needsSettling(run) && <SettleCard flow={flow} run={run} />}
        <ReceiptTotal steps={flow.steps} results={run.results} view={view} />
      </div>
      <div style={NOTCHED.top} className="rounded-b-[1.5rem] bg-paper px-5 pb-7 sm:px-10">
        <div className="grid gap-1 border-t-2 border-dashed border-line-strong pt-7 text-sm">
          <TransactionLink run={run} />
        </div>
      </div>
    </article>
  );
}
