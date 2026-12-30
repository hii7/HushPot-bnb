"use client";

import { ArrowRightIcon, ReceiptIcon } from "@phosphor-icons/react";
import type { Flow, Run } from "@hushpot/domain";
import Link from "next/link";
import { WalletAvatar } from "@/shared/brand/wallet-avatar";
import { formatDate } from "@/shared/lib/format-date";
import { Skeleton } from "@/shared/ui/skeleton";
import { STARTERS } from "../copy/starters";
import { useRuns } from "../hooks/use-runs";
import { Panel } from "../ui/panel";

const HISTORY_GRID = "grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-6 sm:grid-cols-[5rem_minmax(0,1fr)_8rem_8rem]";

function RunRow({ flow, run }: { flow: Flow; run: Run }) {
  return (
    <li className="border-t border-line">
      <Link
        href={`/flows/${run.flowId}/runs/${run.id}`}
        className={`${HISTORY_GRID} group -mx-3 min-h-16 rounded-control px-3 py-3 transition-colors hover:bg-mist`}
      >
        <span className="max-sm:hidden">Run {run.id}</span>
        <span className="flex min-w-0 items-center gap-3">
          <WalletAvatar address={flow[run.startedBy]} size={32} />
          <span className="grid">
            <span className="text-sm">
              <span className="sr-only">Started by </span>
              {STARTERS[run.startedBy]}
            </span>
            <span className="text-xs text-slate sm:hidden">{formatDate(run.startedAt)}</span>
          </span>
        </span>
        <span className="text-sm text-slate max-sm:hidden">{formatDate(run.startedAt)}</span>
        <span className="flex items-center justify-end gap-2 text-sm">
          View receipt
          <ArrowRightIcon
            size={16}
            aria-hidden="true"
            className="transition-transform duration-200 ease-settle group-hover:translate-x-1"
          />
        </span>
      </Link>
    </li>
  );
}

function NoRuns() {
  return (
    <p className="flex items-center gap-4 rounded-panel bg-mist p-5 text-sm text-slate">
      <span className="grid size-10 shrink-0 place-items-center rounded-full bg-paper text-seal ring-1 ring-line">
        <ReceiptIcon size={20} aria-hidden="true" />
      </span>
      No runs yet. Each run leaves a receipt here.
    </p>
  );
}

function RunRows({ flow, runs }: { flow: Flow; runs: readonly Run[] | undefined }) {
  if (!runs) return <Skeleton className="h-16 w-full" />;
  if (runs.length === 0) return <NoRuns />;
  return (
    <>
      <div aria-hidden="true" className={`${HISTORY_GRID} pb-2.5 text-xs text-slate max-sm:hidden`}>
        <span>Run</span>
        <span>Started by</span>
        <span>Date</span>
      </div>
      <ul>
        {runs.map((run) => (
          <RunRow key={run.id} flow={flow} run={run} />
        ))}
      </ul>
    </>
  );
}

export function RunHistory({ flow }: { flow: Flow }) {
  const runs = useRuns(flow.id);
  return (
    <Panel title="History">
      <RunRows flow={flow} runs={runs} />
    </Panel>
  );
}
