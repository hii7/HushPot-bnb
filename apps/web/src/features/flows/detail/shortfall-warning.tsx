import { WarningIcon } from "@phosphor-icons/react";
import { TokenAmount } from "../ui/token-amount";

type ShortfallWarningProps = { flowId: number; shortfall: bigint; revealed: boolean };

export function ShortfallWarning({ flowId, shortfall, revealed }: ShortfallWarningProps) {
  return (
    <div className="mb-5 flex gap-4 rounded-panel bg-warn-soft p-5 text-sm ring-1 ring-warn/20">
      <span className="grid size-10 shrink-0 place-items-center rounded-full bg-paper text-warn">
        <WarningIcon size={20} aria-hidden="true" />
      </span>
      <div className="grid gap-1">
        <p className="text-base text-warn">The pot may not cover every step</p>
        <p>
          A step that cannot be covered is paid 0 and waits until the next period. To cover the full limits, add{" "}
          <TokenAmount value={revealed ? shortfall : null} seed={`shortfall-${flowId}`} logoSize={16} /> before the next
          run.
        </p>
      </div>
    </div>
  );
}
