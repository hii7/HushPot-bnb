import { isAddress, stepRecipient, type SealedStep } from "@hushpot/domain";
import { SelectField, TextField } from "@/shared/ui/field";
import { RecipientComparison } from "./recipient-comparison";
import { UNLISTED_WALLET, type Redirect } from "./run-form";

type RecipientTestProps = {
  steps: readonly SealedStep[];
  redirect: Redirect | null;
  error?: string;
  rejected: boolean;
  onChange: (redirect: Redirect | null) => void;
};

export function RecipientTest({ steps, redirect, error, rejected, onChange }: RecipientTestProps) {
  const payees = steps.filter((step) => stepRecipient(step) !== null);
  const [firstPayee] = payees;
  if (!firstPayee) return null;

  const target = payees.find((step) => step.id === redirect?.stepId);
  const expected = target && stepRecipient(target);

  return (
    <div className="grid gap-4 pt-4">
      <label className="flex min-h-10 cursor-pointer items-center gap-3 text-sm">
        <input
          type="checkbox"
          checked={redirect !== null}
          onChange={(event) =>
            onChange(event.target.checked ? { stepId: firstPayee.id, address: UNLISTED_WALLET } : null)
          }
          className="size-4 accent-ink"
        />
        Test the lock with a different recipient
      </label>
      {redirect && (
        <>
          <p className="text-sm text-slate">
            A wallet that is not on the flow should stop the whole run, and no money should move.
          </p>
          <SelectField
            label="Step to redirect"
            value={redirect.stepId}
            onChange={(event) => onChange({ ...redirect, stepId: event.target.value })}
          >
            {payees.map((step) => (
              <option key={step.id} value={step.id}>
                {step.label}
              </option>
            ))}
          </SelectField>
          <TextField
            label="Send to this wallet instead"
            value={redirect.address}
            error={error}
            spellCheck={false}
            className="font-mono"
            onChange={(event) => onChange({ ...redirect, address: event.target.value.trim() })}
          />
          {target && expected && isAddress(redirect.address) && (
            <RecipientComparison
              expected={expected}
              name={target.label}
              attempted={redirect.address}
              rejected={rejected}
            />
          )}
        </>
      )}
    </div>
  );
}
