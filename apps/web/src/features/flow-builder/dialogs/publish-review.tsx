import { maximumSpend, shortenAddress, type FlowDraft, type PrivateField } from "@hushpot/domain";
import { CalendarDotsIcon, EyeIcon, HourglassMediumIcon, LockKeyIcon } from "@phosphor-icons/react";
import clsx from "clsx";
import type { ReactNode } from "react";
import { STEP_BRANDS } from "@/shared/brand/brands";
import { StepLogo } from "@/shared/brand/brand-logo";
import { TokenLogo } from "@/shared/brand/token-logo";
import { publicTraces, stepEmblem, stepTarget, stepTitle } from "../model/step-catalog";
import { describeViewers } from "../model/visibility-copy";
import { AmountLine } from "../nodes/amount-line";
import { WalletEmblem } from "../nodes/emblems";
import { IconTile, PanelCard } from "../panels/panel-card";

type DraftProps = { draft: FlowDraft };

const EVERYONE = "Everyone";

const PRIVACY_ROWS: readonly { field: PrivateField; label: string }[] = [
  { field: "strategy", label: "The strategy, before it runs" },
  { field: "addresses", label: "Wallets and timing of a run" },
  { field: "fixed-amount", label: "Fixed amounts" },
  { field: "capped-amount", label: "Amounts your agent fills in" },
  { field: "step-cap", label: "Caps and the pot" },
];

function countDays(days: number): string {
  return days === 1 ? "1 day" : `${days} days`;
}

function LockedSteps({ steps }: Pick<FlowDraft, "steps">) {
  return (
    <ul className="grid gap-2">
      {steps.map((step) => (
        <li key={step.id} className="flex flex-wrap items-center gap-x-3 gap-y-1 rounded-xl bg-paper py-2 pr-3 pl-2 text-sm">
          <span className={clsx("grid size-9 shrink-0 max-sm:hidden place-items-center rounded-lg", STEP_BRANDS[step.kind].surface)}>
            <StepLogo kind={step.kind} size={24} />
          </span>
          {stepEmblem(step, 30)}
          <span className="grid min-w-0 flex-1">
            <span className="truncate">{stepTitle(step)}</span>
            <span className="truncate text-xs text-slate">{stepTarget(step)}</span>
          </span>
          <AmountLine
            value={step.limit}
            seed={step.id}
            prefix={step.rule === "capped" && "Up to"}
            className="max-sm:ml-10.5 max-sm:basis-full"
          />
        </li>
      ))}
    </ul>
  );
}

function LockedTerms({ draft }: DraftProps) {
  const { agent, accountant, expiresInDays, intervalDays } = draft;
  const terms = [
    { label: "Agent wallet", value: agent && shortenAddress(agent), mark: <WalletEmblem address={agent} size={28} /> },
    {
      label: "Accountant",
      value: accountant ? shortenAddress(accountant) : "None",
      mark: <WalletEmblem address={accountant} size={28} />,
    },
    {
      label: "Valid for",
      value: countDays(expiresInDays),
      mark: (
        <IconTile>
          <CalendarDotsIcon size={16} weight="fill" />
        </IconTile>
      ),
    },
    {
      label: "Minimum gap",
      value: intervalDays === 0 ? "None" : countDays(intervalDays),
      mark: (
        <IconTile>
          <HourglassMediumIcon size={16} weight="fill" />
        </IconTile>
      ),
    },
  ];
  return (
    <dl className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
      {terms.map(({ label, value, mark }) => (
        <div key={label} className="flex items-center gap-2.5">
          {mark}
          <div className="grid min-w-0">
            <dt className="text-xs text-slate">{label}</dt>
            <dd className="truncate">{value}</dd>
          </div>
        </div>
      ))}
    </dl>
  );
}

function PotSummary({ draft }: DraftProps) {
  const maximum = maximumSpend(draft);
  return (
    <div className="grid gap-2.5 text-sm">
      <p className="flex items-center justify-between gap-4">
        <span className="text-slate">Moves from your private balance</span>
        <AmountLine value={draft.pot} seed="pot" />
      </p>
      <p className="flex items-center justify-between gap-4">
        <span className="text-slate">Most one run can spend</span>
        <AmountLine value={maximum} seed="maximum" />
      </p>
      {draft.pot < maximum && (
        <p className="rounded-control bg-warn-soft px-3.5 py-2.5 text-warn">
          The pot does not cover one full run. Steps that do not fit are paid 0. You can add money later.
        </p>
      )}
      <p className="text-xs text-slate">You can withdraw what is left at any time.</p>
    </div>
  );
}

function ViewerMark({ open }: { open: boolean }): ReactNode {
  const Mark = open ? EyeIcon : LockKeyIcon;
  return (
    <IconTile className={open ? "bg-paper text-slate" : undefined}>
      <Mark size={16} weight="fill" />
    </IconTile>
  );
}

function PrivacySummary({ draft }: DraftProps) {
  const rows = [
    ...PRIVACY_ROWS.map(({ field, label }) => ({ label, viewers: describeViewers(field, draft) })),
    ...publicTraces(draft.steps).map((label) => ({ label, viewers: EVERYONE })),
  ];
  return (
    <dl className="grid gap-3 text-sm">
      {rows.map(({ label, viewers }) => (
        <div key={label} className="flex items-center gap-3">
          <ViewerMark open={viewers === EVERYONE} />
          <div className="grid flex-1 gap-x-4 sm:grid-cols-2">
            <dt className="text-slate">{label}</dt>
            <dd>{viewers}</dd>
          </div>
        </div>
      ))}
    </dl>
  );
}

export function PublishReview({ draft }: DraftProps) {
  return (
    <>
      <PanelCard
        title="Locked for good"
        emblem={
          <IconTile className="bg-ink text-paper">
            <LockKeyIcon size={16} weight="fill" />
          </IconTile>
        }
      >
        <LockedSteps steps={draft.steps} />
        <LockedTerms draft={draft} />
      </PanelCard>
      <PanelCard title="Pot" emblem={<TokenLogo token="cUSDC" size={26} />}>
        <PotSummary draft={draft} />
      </PanelCard>
      <PanelCard
        title="Who can see what"
        emblem={
          <IconTile>
            <EyeIcon size={16} weight="fill" />
          </IconTile>
        }
      >
        <PrivacySummary draft={draft} />
      </PanelCard>
    </>
  );
}
