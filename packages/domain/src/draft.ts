import { isAddress, type Address } from "./address";
import { DAY_IN_MS, MAX_STEPS, maximumSpend, type OpenFlow } from "./flow";
import { isTooHeavy, STEP_TRAITS, stepRecipient, type Step } from "./step";

export type FlowDraft = {
  name: string;
  agent: Address | null;
  accountant: Address | null;
  steps: Step[];
  pot: bigint;
  expiresInDays: number;
  intervalDays: number;
};

export type DraftIssueCode =
  | "missing-name"
  | "missing-agent"
  | "no-steps"
  | "too-many-steps"
  | "too-heavy"
  | "unavailable-step"
  | "missing-recipient"
  | "missing-limit"
  | "empty-pot"
  | "pot-below-maximum";

export type DraftIssue = {
  code: DraftIssueCode;
  severity: "error" | "warning";
  stepId: string | null;
};

function issue(code: DraftIssueCode, severity: DraftIssue["severity"] = "error", stepId: string | null = null) {
  return { code, severity, stepId };
}

export function reviewDraft(draft: FlowDraft): DraftIssue[] {
  const issues: DraftIssue[] = [];
  if (!draft.name.trim()) issues.push(issue("missing-name"));
  if (!draft.agent) issues.push(issue("missing-agent"));
  if (draft.steps.length === 0) issues.push(issue("no-steps"));
  if (draft.steps.length > MAX_STEPS) issues.push(issue("too-many-steps"));
  else if (isTooHeavy(draft.steps)) issues.push(issue("too-heavy"));
  for (const step of draft.steps) {
    if (STEP_TRAITS[step.kind].settlement === "external") issues.push(issue("unavailable-step", "error", step.id));
    const recipient = stepRecipient(step);
    if (recipient !== null && !isAddress(recipient)) issues.push(issue("missing-recipient", "error", step.id));
    if (step.limit <= 0n) issues.push(issue("missing-limit", "error", step.id));
  }
  if (draft.pot <= 0n) issues.push(issue("empty-pot"));
  else if (draft.pot < maximumSpend(draft)) issues.push(issue("pot-below-maximum", "warning"));
  return issues;
}

export function isPublishable(issues: readonly DraftIssue[]): boolean {
  return issues.every((entry) => entry.severity !== "error");
}

export type FlowOrigin = { owner: Address; agent: Address; createdAt: number };

export function openFlow(draft: FlowDraft, { owner, agent, createdAt }: FlowOrigin): Omit<OpenFlow, "id" | "strategyKey"> {
  return {
    name: draft.name.trim(),
    owner,
    agent,
    accountant: draft.accountant,
    steps: draft.steps,
    pot: draft.pot,
    revoked: false,
    createdAt,
    expiresAt: createdAt + draft.expiresInDays * DAY_IN_MS,
    intervalDays: draft.intervalDays,
    approved: false,
    lastRunAt: null,
  };
}
