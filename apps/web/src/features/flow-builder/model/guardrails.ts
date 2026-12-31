import type { FlowDraft } from "@hushpot/domain";

export function describeGuardrails({ intervalDays, expiresInDays }: Pick<FlowDraft, "intervalDays" | "expiresInDays">): string[] {
  const gap = intervalDays === 1 ? "1 day" : `${intervalDays} days`;
  return [
    "Recipients are locked, and a different wallet cancels the run",
    "Above a private limit, a step pays 0",
    "Every run needs your approval",
    intervalDays > 0 ? `At least ${gap} between runs` : "No waiting time between approved runs",
    `Stops working after ${expiresInDays} days`,
    "Your agent cannot withdraw or change anything",
  ];
}
