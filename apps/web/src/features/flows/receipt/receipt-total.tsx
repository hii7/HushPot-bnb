import { sumAmounts, type Step, type StepResult } from "@hushpot/domain";
import { TokenAmount } from "../ui/token-amount";
import { canReadPaid, type ReceiptView } from "./viewers";

type ReceiptTotalProps = { steps: readonly Step[]; results: readonly StepResult[]; view: ReceiptView };

export function ReceiptTotal({ steps, results, view }: ReceiptTotalProps) {
  const total = sumAmounts(results.map((result) => result.paid));
  const readable = steps.every((step) => canReadPaid(view, step));
  return (
    <p className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 rounded-panel bg-seal-soft px-5 py-4">
      <span>Total paid</span>
      <TokenAmount value={readable ? total : null} seed="total" logoSize={30} className="text-2xl" />
    </p>
  );
}
