import {
  isAddress,
  isRoute,
  shortenAddress,
  STEP_TRAITS,
  TOKENS,
  type AmountRule,
  type Step,
  type StepKind,
} from "@hushpot/domain";
import type { ReactNode } from "react";
import { BrandLogo } from "@/shared/brand/brand-logo";
import { TokenLogo } from "@/shared/brand/token-logo";
import { Detail } from "../fields/detail";
import { NO_RECIPIENT, RecipientField } from "../fields/recipient-field";
import { PairEmblem, WalletEmblem } from "../nodes/emblems";

type StepOf<Kind extends StepKind> = Extract<Step, { kind: Kind }>;

type StepDefinition<Definition extends Step> = {
  purpose: string;
  destination: string;
  yields: string;
  create: (id: string) => Definition;
  target: (step: Definition) => string;
  emblem: (step: Definition, size: number) => ReactNode;
  privacy: Record<AmountRule, string> | null;
  fields: (step: Definition, change: (step: Step) => void) => ReactNode;
};

const STEP_CATALOG: { [Kind in StepKind]: StepDefinition<StepOf<Kind>> } = {
  pay: {
    purpose: "Send to one wallet",
    destination: "Who gets paid",
    yields: "Wallet",
    create: (id) => ({ id, kind: "pay", label: "New payment", rule: "fixed", limit: 0n, recipient: NO_RECIPIENT }),
    target: (step) => (isAddress(step.recipient) ? shortenAddress(step.recipient) : "No recipient yet"),
    emblem: (step, size) => <WalletEmblem address={step.recipient} name={step.label} size={size} />,
    privacy: null,
    fields: (step, change) => (
      <RecipientField name={step.label} value={step.recipient} onChange={(recipient) => change({ ...step, recipient })} />
    ),
  },
  swap: {
    purpose: "Into private BNB",
    destination: "What you swap into",
    yields: "cBNB",
    create: (id) => ({ id, kind: "swap", label: "Gas reserve", rule: "capped", limit: 0n, receive: "cBNB" }),
    target: (step) => `cUSDC to ${step.receive}`,
    emblem: (step, size) => <PairEmblem from="cUSDC" to={step.receive} size={size} />,
    privacy: {
      fixed: "Your amount is encrypted. The total of each swap batch is public.",
      capped: "Only you can see the cap. Your agent sees the amount it types. The total of each swap batch is public.",
    },
    fields: (step) => <Detail label="You receive" value={`${TOKENS[step.receive].name} (${step.receive})`} logo={<TokenLogo token={step.receive} size={20} />} />,
  },
  yield: {
    purpose: "Deposit idle cash",
    destination: "Where it is deposited",
    yields: "Vault",
    create: (id) => ({
      id,
      kind: "yield",
      label: "Idle cash",
      rule: "fixed",
      limit: 0n,
      vault: "Preview USDC vault",
    }),
    target: (step) => step.vault,
    emblem: (_step, size) => <TokenLogo token="cUSDC" size={size} />,
    privacy: {
      fixed: "Your amount is encrypted. The total of each deposit batch is public.",
      capped: "Only you can see the cap. Your agent sees the amount it types. The total of each batch is public.",
    },
    fields: (step) => <Detail label="Vault" logo={<BrandLogo name="hushpot" size={20} />} value={step.vault} hint="A test vault. The yield is simulated." />,
  },
};

type SettlementCopy = { badge: string; note: string; explain: string };

const BATCHED: SettlementCopy = {
  badge: "Batched",
  note: "Settles in a batch",
  explain: "Settles in a batch, so it finishes some time after the run.",
};

const STEP_KINDS: readonly StepKind[] = ["pay", "swap", "yield"];

export const PALETTE = STEP_KINDS.map((kind) => ({
  kind,
  title: STEP_TRAITS[kind].title,
  purpose: STEP_CATALOG[kind].purpose,
  yields: STEP_CATALOG[kind].yields,
}));

export function isStepKind(value: string): value is StepKind {
  return value in STEP_CATALOG;
}

export function createStep(kind: StepKind): Step {
  return STEP_CATALOG[kind].create(crypto.randomUUID());
}

export function stepTitle(step: Step): string {
  return step.label.trim() || STEP_TRAITS[step.kind].title;
}

export function destinationTitle(step: Step): string {
  return STEP_CATALOG[step.kind].destination;
}

export function settlementCopy(step: Step): SettlementCopy | null {
  return isRoute(step) ? BATCHED : null;
}

export function privacyOverride(step: Step): string | null {
  return STEP_CATALOG[step.kind].privacy?.[step.rule] ?? null;
}

export function publicTraces(steps: readonly Step[]): string[] {
  return steps.some(isRoute) ? ["Swap and Earn batch totals"] : [];
}

function targetFor<Kind extends StepKind>(kind: Kind, step: StepOf<Kind>): string {
  return STEP_CATALOG[kind].target(step);
}

export function stepTarget(step: Step): string {
  return targetFor(step.kind, step);
}

function emblemFor<Kind extends StepKind>(kind: Kind, step: StepOf<Kind>, size: number): ReactNode {
  return STEP_CATALOG[kind].emblem(step, size);
}

export function stepEmblem(step: Step, size: number): ReactNode {
  return emblemFor(step.kind, step, size);
}

function fieldsFor<Kind extends StepKind>(kind: Kind, step: StepOf<Kind>, change: (step: Step) => void): ReactNode {
  return STEP_CATALOG[kind].fields(step, change);
}

export function renderStepFields(step: Step, change: (step: Step) => void): ReactNode {
  return fieldsFor(step.kind, step, change);
}
