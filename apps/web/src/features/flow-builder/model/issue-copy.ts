import { reviewDraft, type DraftIssue, type DraftIssueCode, type FlowDraft } from "@hushpot/domain";
import type { StatusTone } from "@/shared/ui/status-label";
import type { Sheet } from "./sheet";

export type BuilderIssue = Omit<DraftIssue, "code"> & { code: DraftIssueCode | "pot-above-balance" };

export const ISSUE_COPY: Record<BuilderIssue["code"], { message: string; opens: Sheet }> = {
  "missing-name": { message: "Give this flow a name", opens: "inspector" },
  "missing-agent": { message: "Choose the wallet your agent will use", opens: "inspector" },
  "no-steps": { message: "Add at least one step", opens: "palette" },
  "too-many-steps": { message: "Keep the flow to 5 steps", opens: "inspector" },
  "too-heavy": { message: "Use at most 2 swap or earn steps, in a flow of up to 4 steps", opens: "inspector" },
  "unavailable-step": { message: "Bridge does not work on testnet. Remove this step", opens: "inspector" },
  "missing-recipient": { message: "Enter a wallet address", opens: "inspector" },
  "missing-limit": { message: "Set an amount", opens: "inspector" },
  "empty-pot": { message: "Put money in the pot", opens: "inspector" },
  "pot-below-maximum": { message: "The pot is smaller than one full run", opens: "inspector" },
  "pot-above-balance": { message: "The pot is larger than your private balance", opens: "inspector" },
};

export function isOverdrawn({ pot }: Pick<FlowDraft, "pot">, available: bigint | null): boolean {
  return available !== null && pot > available;
}

export function findIssues(draft: FlowDraft, available: bigint | null): BuilderIssue[] {
  const issues: BuilderIssue[] = reviewDraft(draft);
  return isOverdrawn(draft, available)
    ? [...issues, { code: "pot-above-balance", severity: "warning", stepId: null }]
    : issues;
}

export function summariseIssues(issues: readonly BuilderIssue[]): { tone: StatusTone; text: string } {
  const errors = issues.filter((issue) => issue.severity === "error").length;
  if (errors > 0) return { tone: "stop", text: errors === 1 ? "1 thing to fix" : `${errors} things to fix` };
  if (issues.length > 0) return { tone: "warn", text: "Check the pot" };
  return { tone: "ok", text: "Ready to publish" };
}
