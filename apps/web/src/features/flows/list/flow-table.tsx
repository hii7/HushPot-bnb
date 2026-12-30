import type { Flow } from "@hushpot/domain";
import clsx from "clsx";
import type { Ref } from "react";
import { SURFACE } from "../ui/panel";
import { FlowRow } from "./flow-row";
import { LIST_GRID } from "./list-grid";

type FlowTableProps = {
  flows: readonly Flow[];
  now: number;
  revealed: boolean;
  headingRef: Ref<HTMLHeadingElement>;
};

export function FlowTable({ flows, now, revealed, headingRef }: FlowTableProps) {
  return (
    <section className={clsx(SURFACE, "overflow-hidden")}>
      <h2 ref={headingRef} tabIndex={-1} className="px-5 pt-6 pb-4 text-xl tracking-[-0.035em] outline-none sm:px-7">
        Your flows
      </h2>
      <div aria-hidden="true" className={`${LIST_GRID} px-7 pb-2.5 text-xs text-slate max-lg:hidden`}>
        <span className="col-span-2">Flow</span>
        <span>Status</span>
        <span>Next run</span>
        <span className="text-right">Pot</span>
      </div>
      <ul>
        {flows.map((flow) => (
          <FlowRow key={flow.id} flow={flow} now={now} revealed={revealed} />
        ))}
      </ul>
    </section>
  );
}
