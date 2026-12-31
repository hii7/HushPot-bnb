"use client";

import { formatAmount, STEP_TRAITS, stepRecipient, sumAmounts, type Address, type Flow, type Run } from "@hushpot/domain";
import type { ReactNode } from "react";
import { createPortal } from "react-dom";
import { NETWORK } from "@/composition/container";
import { Logo } from "@/shared/ui/logo";
import { NETWORK_NAME } from "../copy/network";
import { stepTarget } from "../copy/steps";
import { useTransaction } from "../hooks/use-runs";
import { formatReceiptTime } from "./receipt-facts";
import { PROGRESS_COPY } from "./step-progress";
import { canReadPaid, canReadRequested, type ReceiptView } from "./viewers";

type ReceiptInvoiceProps = { flow: Flow; run: Run; view: ReceiptView };

const HEADING = "pb-2.5 font-normal text-slate";
const FIGURE = "py-4 pl-4 text-right align-top whitespace-nowrap";

function Amount({ value }: { value: bigint | null }) {
  return value === null ? <span className="text-slate">Encrypted</span> : formatAmount(value, "cUSDC");
}

function Party({ role, name, address }: { role: string; name: string; address: Address }) {
  return (
    <div className="grid content-start gap-1">
      <dt className="text-slate">{role}</dt>
      <dd className="text-base">{name}</dd>
      <dd className="font-mono text-[0.6875rem] break-all text-slate">{address}</dd>
    </div>
  );
}

function Fact({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid gap-1">
      <dt className="text-slate">{label}</dt>
      <dd>{children}</dd>
    </div>
  );
}

export function ReceiptInvoice({ flow, run, view }: ReceiptInvoiceProps) {
  const hash = useTransaction(run);
  const named = view.viewer === "owner";
  const lines = flow.steps.flatMap((step, index) => {
    const result = run.results[index];
    if (!result) return [];
    const kind = STEP_TRAITS[step.kind].title;
    const paid = canReadPaid(view) ? result.paid : null;
    return {
      id: step.id,
      title: named ? step.label : `Step ${index + 1}, ${kind.toLowerCase()}`,
      target: stepRecipient(step) ?? stepTarget(step),
      requested: canReadRequested(view, step) ? result.requested : null,
      paid,
      progress: paid === 0n ? "Not paid" : PROGRESS_COPY[result.progress],
    };
  });
  const payments = lines.map(({ paid }) => paid).filter((paid) => paid !== null);
  const total = payments.length === lines.length ? sumAmounts(payments) : null;
  const title = named ? flow.name : `Flow ${flow.id}`;

  return createPortal(
    <article
      data-print-sheet=""
      className="hidden min-h-[296mm] flex-col bg-paper p-[18mm] text-xs text-ink [page:receipt] [print-color-adjust:exact] print:flex"
    >
      <header className="flex items-start justify-between gap-8">
        <Logo />
        <div className="grid justify-items-end gap-1.5">
          <h1 className="text-2xl leading-none tracking-[-0.045em]">Payment receipt</h1>
          <p className="text-slate">
            No. HP-{flow.id}-{run.id}
          </p>
        </div>
      </header>
      <dl className="mt-12 grid grid-cols-3 gap-6 border-y border-line py-5">
        <Fact label="Date">{formatReceiptTime(run.startedAt)}</Fact>
        <Fact label="Payment flow">{title}</Fact>
        <Fact label="Network">{NETWORK_NAME}</Fact>
      </dl>
      <dl className="mt-7 grid grid-cols-2 gap-10">
        <Party role="Paid from" name={`${title} pot`} address={flow.owner} />
        <Party role="Started by" name={run.startedBy === "agent" ? "AI agent" : "Owner"} address={flow[run.startedBy]} />
      </dl>
      <table className="mt-12 w-full border-collapse text-left">
        <thead className="border-b border-ink">
          <tr>
            <th className={HEADING}>Payment</th>
            <th className={`${HEADING} pl-4 text-right`}>Requested</th>
            <th className={`${HEADING} pl-4 text-right`}>Paid, cUSDC</th>
            <th className={`${HEADING} pl-4 text-right`}>Status</th>
          </tr>
        </thead>
        <tbody>
          {lines.map(({ id, title: name, target, requested, paid, progress }) => (
            <tr key={id} className="break-inside-avoid border-b border-line">
              <td className="py-4">
                <p className="text-sm">{name}</p>
                <p className="font-mono text-[0.6875rem] text-slate">{target}</p>
              </td>
              <td className={FIGURE}>
                <Amount value={requested} />
              </td>
              <td className={FIGURE}>
                <Amount value={paid} />
              </td>
              <td className={FIGURE}>{progress}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-6 ml-auto flex w-[88mm] items-baseline justify-between gap-6 rounded-panel bg-seal-soft px-5 py-4 text-sm">
        Total paid
        <span className="text-xl leading-none tracking-[-0.035em]">
          <Amount value={total} /> {total !== null && "cUSDC"}
        </span>
      </p>
      <footer className="mt-auto grid gap-4 border-t border-line pt-5 text-slate">
        <div className="grid gap-1">
          <p>Transaction</p>
          <p className="font-mono text-[0.6875rem] break-all text-ink">
            {NETWORK.explorer && hash ? <a href={`${NETWORK.explorer}/tx/${hash}`}>{hash}</a> : (hash ?? `Block ${run.blockNumber}`)}
          </p>
        </div>
        <p>
          Amounts stay encrypted on BNB Chain. This file was made in a browser and never sent to HushPot. Paid with test
          money that has no value. This is not a tax invoice.
        </p>
      </footer>
    </article>,
    document.body,
  );
}
