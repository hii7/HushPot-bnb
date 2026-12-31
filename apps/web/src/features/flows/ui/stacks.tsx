import clsx from "clsx";
import { stepRecipient, type SealedStep } from "@hushpot/domain";
import { StepLogo } from "@/shared/brand/brand-logo";
import { STEP_BRANDS } from "@/shared/brand/brands";
import { WalletAvatar } from "@/shared/brand/wallet-avatar";

type StackProps = { steps: readonly SealedStep[]; size?: number; className?: string };

const ROW = "flex shrink-0 items-center";
const RING = "ring-2 ring-white";

function overlap(size: number): string {
  return size < 28 ? "[&>*+*]:-ml-1" : "[&>*+*]:-ml-2.5";
}

export function StepLogoStack({ steps, size = 36, className }: StackProps) {
  const kinds = [...new Set(steps.map((step) => step.kind))];
  return (
    <span aria-hidden="true" className={clsx(ROW, overlap(size), className)}>
      {kinds.map((kind) => (
        <span key={kind} className={clsx("grid place-items-center rounded-full p-[3px]", RING, STEP_BRANDS[kind].surface)}>
          <StepLogo kind={kind} size={size - 6} />
        </span>
      ))}
    </span>
  );
}

export function PeopleStack({ steps, size = 28, className }: StackProps) {
  return (
    <span aria-hidden="true" className={clsx(ROW, overlap(size), className)}>
      {steps.map((step) => {
        const recipient = stepRecipient(step);
        return (
          recipient && (
            <WalletAvatar key={step.id} address={recipient} name={step.label} size={size} className={RING} />
          )
        );
      })}
    </span>
  );
}
