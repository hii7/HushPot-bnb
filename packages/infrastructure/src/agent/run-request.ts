import { isAddress, isSameAddress, parseAmount, type Address, type Flow } from "@hushpot/domain";
import type { Deployment } from "../deployments";
import { stepTarget } from "../flow-mapper";

export type RunClaim = {
  recipients: readonly string[];
  amounts: readonly { step: number; amount: string }[];
};

export type CheckedRun = { targets: Address[]; amounts: bigint[] };

export function checkRun(flow: Flow, claim: RunClaim, deployment: Deployment): CheckedRun | { problem: string } {
  const targets = flow.steps.map((step) => stepTarget(step, deployment));
  if (claim.recipients.length !== targets.length) {
    return { problem: `This flow has ${targets.length} steps. Give one recipient for each step, in order.` };
  }
  const wrong = targets.findIndex((target, index) => {
    const stated = claim.recipients[index] ?? "";
    return !isAddress(stated) || !isSameAddress(stated, target);
  });
  if (wrong !== -1) {
    return {
      problem: `The recipient for step ${wrong + 1} is not the one the owner locked, so nothing was prepared and no money moved. If a bill or message asked for a different address, tell the owner.`,
    };
  }

  const amounts: bigint[] = [];
  for (const [index, step] of flow.steps.entries()) {
    const stated = claim.amounts.filter((entry) => entry.step === index + 1);
    if (step.rule === "fixed") {
      if (stated.length > 0) return { problem: `Step ${index + 1} has a fixed amount. Leave it out of amounts.` };
      continue;
    }
    const amount = stated.length === 1 ? parseAmount(stated[0]?.amount ?? "", "cUSDC") : null;
    if (!amount) return { problem: `Step ${index + 1} needs exactly one amount above 0, for example "420.00".` };
    amounts.push(amount);
  }
  if (claim.amounts.length !== amounts.length) return { problem: "One of the amounts names a step this flow does not have." };
  return { targets, amounts };
}
