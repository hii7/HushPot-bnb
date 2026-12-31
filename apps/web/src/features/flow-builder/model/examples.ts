import type { FlowDraft, PayStep, SwapStep, YieldStep } from "@hushpot/domain";

export type TemplateId = "team-pay" | "salaries" | "contractors" | "treasury" | "gas-reserve" | "idle-cash";

export type FlowTemplate = {
  id: TemplateId;
  purpose: string;
  hidden: string;
  draft: FlowDraft;
};

export const EMPTY_DRAFT: FlowDraft = {
  name: "",
  agent: null,
  accountant: null,
  steps: [],
  pot: 0n,
  expiresInDays: 180,
  intervalDays: 30,
};

function pay(id: string, label: string, rule: PayStep["rule"]): PayStep {
  return { id, kind: "pay", label, rule, limit: 0n, recipient: "0x" };
}

function swap(id: string, label: string, rule: SwapStep["rule"]): SwapStep {
  return { id, kind: "swap", label, rule, limit: 0n, receive: "cBNB" };
}

function earn(id: string, label: string, rule: YieldStep["rule"]): YieldStep {
  return { id, kind: "yield", label, rule, limit: 0n, vault: "Preview USDC vault" };
}

export const TEMPLATES: readonly FlowTemplate[] = [
  {
    id: "team-pay",
    purpose: "One salary and one supplier bill in the same monthly run.",
    hidden: "Your agent never sees the salary, or the cap on the bill.",
    draft: {
      ...EMPTY_DRAFT,
      name: "Monthly team pay",
      steps: [pay("teammate", "Teammate", "fixed"), pay("supplier", "Supplier", "capped")],
    },
  },
  {
    id: "salaries",
    purpose: "Four fixed salaries, sent together once a month.",
    hidden: "Nobody sees a salary but you and the person it pays.",
    draft: {
      ...EMPTY_DRAFT,
      name: "Salary run",
      steps: ["Design", "Engineering", "Operations", "Support"].map((team) => pay(team.toLowerCase(), team, "fixed")),
    },
  },
  {
    id: "contractors",
    purpose: "Your agent reads three invoices and fills in each amount.",
    hidden: "Each cap stays yours. A bill above it pays 0.",
    draft: {
      ...EMPTY_DRAFT,
      name: "Contractor invoices",
      intervalDays: 7,
      steps: [pay("writer", "Writer", "capped"), pay("developer", "Developer", "capped"), pay("agency", "Agency", "capped")],
    },
  },
  {
    id: "treasury",
    purpose: "Pay operations, top up BNB and put the rest to work.",
    hidden: "The split is encrypted. Swap and Earn show batch totals.",
    draft: {
      ...EMPTY_DRAFT,
      name: "Treasury split",
      steps: [pay("operations", "Operations", "fixed"), swap("gas", "Gas reserve", "fixed"), earn("idle", "Idle cash", "fixed")],
    },
  },
  {
    id: "gas-reserve",
    purpose: "Your agent swaps into private BNB before fees run out.",
    hidden: "Your agent never sees how much it may swap.",
    draft: { ...EMPTY_DRAFT, name: "Gas reserve", intervalDays: 7, steps: [swap("gas", "Gas reserve", "capped")] },
  },
  {
    id: "idle-cash",
    purpose: "Move a weekly amount of spare cash into a test vault.",
    hidden: "The amount is encrypted. Earn shows a batch total.",
    draft: { ...EMPTY_DRAFT, name: "Idle cash", intervalDays: 7, steps: [earn("idle", "Idle cash", "fixed")] },
  },
];

export const STARTER_DRAFT: FlowDraft = TEMPLATES[0]?.draft ?? EMPTY_DRAFT;

export function isUntouched(draft: FlowDraft): boolean {
  return draft === EMPTY_DRAFT || TEMPLATES.some((template) => template.draft === draft);
}
