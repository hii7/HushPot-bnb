import { CalendarCheckIcon } from "@phosphor-icons/react";
import { flowStatus, type Flow } from "@hushpot/domain";
import clsx from "clsx";
import type { ReactNode } from "react";
import { TokenLogo } from "@/shared/brand/token-logo";
import { useWalletStore } from "@/shared/stores/wallet-store";
import { SealedAmount } from "@/shared/ui/sealed-amount";
import { FLOW_STATUS } from "../copy/flow-status";
import { SURFACE } from "../ui/panel";
import { RevealToggle } from "../ui/reveal-toggle";
import { StepLogoStack } from "../ui/stacks";
import { findNextPossibleRun, listActiveFlows } from "./next-possible-run";

type FactProps = { mark: ReactNode; label: string; note?: string; className?: string; children: ReactNode };

function Fact({ mark, label, note, className, children }: FactProps) {
  return (
    <div className={clsx("flex min-w-0 items-center gap-4 px-5 py-4 lg:py-5", className)}>
      <span className="shrink-0 max-sm:hidden">{mark}</span>
      <div className="grid min-w-0">
        <dt className="text-xs text-slate">{label}</dt>
        <dd className="grid text-lg">
          {children}
          {note && <span className="truncate text-xs text-slate">{note}</span>}
        </dd>
      </div>
    </div>
  );
}

type SummaryBandProps = {
  flows: readonly Flow[];
  now: number;
  revealed: boolean;
  opening: boolean;
  onReveal: (revealed: boolean) => void;
};

export function SummaryBand({ flows, now, revealed, opening, onReveal }: SummaryBandProps) {
  const account = useWalletStore((state) => state.account);
  const balances = useWalletStore((state) => state.balances);
  const active = listActiveFlows(flows, now);
  const next = findNextPossibleRun(flows, now);

  return (
    <div className={clsx(SURFACE, "relative lg:flex lg:items-center lg:pr-5")}>
      <dl className="grid flex-1 grid-cols-2 lg:grid-cols-3">
        <Fact
          mark={<TokenLogo token="cUSDC" size={40} />}
          label="Private balance"
          note="Outside your pots"
          className="max-lg:col-span-2"
        >
          <SealedAmount value={revealed ? (balances?.privateUsdc ?? null) : null} seed={account ?? "balance"} />
        </Fact>
        <Fact
          mark={<StepLogoStack steps={active.flatMap((flow) => flow.steps)} />}
          label="Active flows"
          className="border-line max-lg:border-t lg:border-l"
          note={active.length < flows.length ? `${flows.length - active.length} no longer running` : undefined}
        >
          {active.length}
        </Fact>
        <Fact
          mark={
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-seal-soft text-seal">
              <CalendarCheckIcon size={20} aria-hidden="true" />
            </span>
          }
          label="Next possible run"
          className="border-l border-line max-lg:border-t"
          note={next?.name}
        >
          {next ? FLOW_STATUS[flowStatus(next, now)].nextRun(next) : "None"}
        </Fact>
      </dl>
      <RevealToggle subject="amounts" revealed={revealed} opening={opening} onChange={onReveal} className="max-lg:absolute max-lg:top-4 max-lg:right-4 max-sm:px-3.5" />
    </div>
  );
}
