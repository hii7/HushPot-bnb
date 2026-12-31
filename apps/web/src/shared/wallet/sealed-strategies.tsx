"use client";

import { LockKeyIcon } from "@phosphor-icons/react";
import { OpenStrategies } from "./open-strategies";

export function SealedStrategies({ flowIds }: { flowIds: readonly number[] }) {
  const one = flowIds.length === 1;
  return (
    <section
      aria-label="Sealed strategies"
      className="flex flex-wrap items-center justify-between gap-x-8 gap-y-5 rounded-panel bg-seal-soft p-5 sm:p-6"
    >
      <div className="flex min-w-0 flex-1 basis-72 items-center gap-4">
        <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-full bg-paper text-seal">
          <LockKeyIcon size={20} weight="fill" />
        </span>
        <div className="grid gap-0.5">
          <h2 className="text-lg leading-snug">
            {one ? "One of your strategies is sealed" : `${flowIds.length} of your strategies are sealed`}
          </h2>
          <p className="text-sm text-pretty text-slate">
            This browser does not have {one ? "its key" : "their keys"} yet. Sign once to open {one ? "it" : "them"}. No money moves.
          </p>
        </div>
      </div>
      <OpenStrategies flowIds={flowIds} />
    </section>
  );
}
