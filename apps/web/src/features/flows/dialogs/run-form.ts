import { isAddress, parseAmount, stepRecipient, type Address, type SealedStep, type StepInput } from "@hushpot/domain";

export type Redirect = { stepId: string; address: string };

export type RunForm = {
  amounts: Record<string, string>;
  redirect: Redirect | null;
};

export type RunFormErrors = {
  amounts: Record<string, string>;
  address?: string;
};

export type RunFormReading = { inputs: StepInput[] } | { errors: RunFormErrors };

export const NO_ERRORS: RunFormErrors = { amounts: {} };

export const UNLISTED_WALLET: Address = "0x6b3e9d1f5a7c2e4860b9d3f1a5c7e2b4d6f8a093";

const AMOUNT_ERROR = "Enter an amount above 0, like 420 or 1,250.50";
const ADDRESS_ERROR = "Enter a full wallet address: 0x followed by 40 characters";

export function readRunForm(steps: readonly SealedStep[], { amounts, redirect }: RunForm): RunFormReading {
  const errors: RunFormErrors = { amounts: {} };
  if (redirect && !isAddress(redirect.address)) errors.address = ADDRESS_ERROR;

  const inputs = steps.map((step): StepInput => {
    const amount = step.rule === "fixed" ? null : parseAmount(amounts[step.id] ?? "", "cUSDC");
    if (!amount && step.rule === "capped") errors.amounts[step.id] = AMOUNT_ERROR;
    const redirected = redirect?.stepId === step.id && isAddress(redirect.address) ? redirect.address : null;
    return { stepId: step.id, amount: amount ?? 0n, recipient: redirected ?? stepRecipient(step) };
  });

  const invalid = errors.address !== undefined || Object.keys(errors.amounts).length > 0;
  return invalid ? { errors } : { inputs };
}
