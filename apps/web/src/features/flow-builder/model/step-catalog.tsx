import {
  isAddress,
  shortenAddress,
  STEP_TRAITS,
  TOKENS,
  type AmountRule,
  type BridgeChain,
  type Step,
  type StepKind,
  type StepTraits,
} from "@hushpot/domain";
import { ArrowRightIcon } from "@phosphor-icons/react/ssr";
import type { ReactNode } from "react";
import { SelectField } from "@/shared/ui/field";
import { BrandLogo } from "@/shared/brand/brand-logo";
import { TokenLogo } from "@/shared/brand/token-logo";
import { Detail } from "../fields/detail";
import { NO_RECIPIENT, RecipientField } from "../fields/recipient-field";
import { ChainEmblem, PairEmblem, WalletEmblem } from "../nodes/emblems";

type StepOf<Kind extends StepKind> = Extract<Step, { kind: Kind }>;

type StepDefinition<Definition extends Step> = {
  purpose: string;
  destination: string;
  sample: ReactNode;
  create: (id: string) => Definition;
  target: (step: Definition) => string;
  emblem: (step: Definition, size: number) => ReactNode;
  privacy: Record<AmountRule, string> | null;
  publicTrace: string | null;
  fields: (step: Definition, change: (step: Step) => void) => ReactNode;
};

const BRIDGE_CHAINS: readonly BridgeChain[] = ["Base", "Arbitrum", "Ethereum"];

function SwapRoute() {
  return (
    <span className="flex items-center gap-1.5">
      <TokenLogo token="cUSDC" size={16} />
      <ArrowRightIcon size={10} weight="bold" className="text-field" />
      <TokenLogo token="cBNB" size={16} />
    </span>
  );
}

function ChainLogos() {
  return (
    <span className="flex gap-0.5">
      {BRIDGE_CHAINS.map((chain) => (
        <ChainEmblem key={chain} chain={chain} size={18} />
      ))}
    </span>
  );
}

const NO_RECIPIENT_TEXT = "No recipient yet";

const STEP_CATALOG: { [Kind in StepKind]: StepDefinition<StepOf<Kind>> } = {
  pay: {
    purpose: "Send to one wallet",
    destination: "Who gets paid",
    sample: <TokenLogo token="cUSDC" size={16} />,
    create: (id) => ({ id, kind: "pay", label: "New payment", rule: "fixed", limit: 0n, recipient: NO_RECIPIENT }),
    target: (step) => (isAddress(step.recipient) ? shortenAddress(step.recipient) : NO_RECIPIENT_TEXT),
    emblem: (step, size) => <WalletEmblem address={step.recipient} name={step.label} size={size} />,
    privacy: null,
    publicTrace: null,
    fields: (step, change) => (
      <RecipientField name={step.label} value={step.recipient} onChange={(recipient) => change({ ...step, recipient })} />
    ),
  },
  swap: {
    purpose: "Into private BNB",
    destination: "What you swap into",
    sample: <SwapRoute />,
    create: (id) => ({ id, kind: "swap", label: "Gas reserve", rule: "capped", limit: 0n, receive: "cBNB" }),
    target: (step) => `cUSDC to ${step.receive}`,
    emblem: (step, size) => <PairEmblem from="cUSDC" to={step.receive} size={size} />,
    privacy: {
      fixed: "Your amount is encrypted. The total of each swap batch is public.",
      capped: "Only you can see the cap. Your agent sees the amount it types. The total of each swap batch is public.",
    },
    publicTrace: "Swap and Earn batch totals",
    fields: (step) => <Detail label="You receive" value={`${TOKENS[step.receive].name} (${step.receive})`} logo={<TokenLogo token={step.receive} size={20} />} />,
  },
  yield: {
    purpose: "Deposit idle cash",
    destination: "Where it is deposited",
    sample: <TokenLogo token="cUSDC" size={16} />,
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
    publicTrace: "Swap and Earn batch totals",
    fields: (step) => <Detail label="Vault" logo={<BrandLogo name="hushpot" size={20} />} value={step.vault} hint="A test vault. The yield is simulated." />,
  },
  bridge: {
    purpose: "To another chain",
    destination: "Where it goes",
    sample: <ChainLogos />,
    create: (id) => ({
      id,
      kind: "bridge",
      label: "Bridge out",
      rule: "fixed",
      limit: 0n,
      chain: "Base",
      recipient: NO_RECIPIENT,
    }),
    target: (step) => (isAddress(step.recipient) ? `${shortenAddress(step.recipient)} on ${step.chain}` : NO_RECIPIENT_TEXT),
    emblem: (step, size) => <ChainEmblem chain={step.chain} size={size} />,
    privacy: {
      fixed: "Anyone can see this amount when it crosses chains.",
      capped: "Only you can see the cap. Anyone can see the amount when it crosses chains.",
    },
    publicTrace: "Bridge deposits and payouts",
    fields: (step, change) => (
      <>
        <SelectField
          label="Destination chain"
          value={step.chain}
          leading={<ChainEmblem chain={step.chain} size={22} />}
          onChange={(event) => {
            const chain = BRIDGE_CHAINS.find((option) => option === event.target.value);
            if (chain) change({ ...step, chain });
          }}
        >
          {BRIDGE_CHAINS.map((chain) => (
            <option key={chain}>{chain}</option>
          ))}
        </SelectField>
        <RecipientField name={step.label} value={step.recipient} onChange={(recipient) => change({ ...step, recipient })} />
      </>
    ),
  },
};

type SettlementCopy = { badge: string; note: string; explain: string };

const SETTLEMENT_COPY: Record<StepTraits["settlement"], SettlementCopy | null> = {
  instant: null,
  batched: { badge: "Batched", note: "Settles in a batch", explain: "Settles in a batch, so it finishes some time after the run." },
  external: { badge: "You sign", note: "You sign this one", explain: "You sign this step yourself. Your agent cannot do it for you." },
};

const TESTNET_KINDS: readonly StepKind[] = ["pay", "swap", "yield"];

export const PALETTE = TESTNET_KINDS.map((kind) => ({
  kind,
  title: STEP_TRAITS[kind].title,
  purpose: STEP_CATALOG[kind].purpose,
  sample: STEP_CATALOG[kind].sample,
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
  return SETTLEMENT_COPY[STEP_TRAITS[step.kind].settlement];
}

export function privacyOverride(step: Step): string | null {
  return STEP_CATALOG[step.kind].privacy?.[step.rule] ?? null;
}

export function publicTraces(steps: readonly Step[]): string[] {
  const traces = steps.map((step) => STEP_CATALOG[step.kind].publicTrace).filter((trace) => trace !== null);
  return [...new Set(traces)];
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
