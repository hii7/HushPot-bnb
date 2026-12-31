import { stepRecipient, type SealedStep } from "@hushpot/domain";
import { CHAIN_BRANDS } from "@/shared/brand/brands";
import { BrandLogo } from "@/shared/brand/brand-logo";
import { TokenLogo } from "@/shared/brand/token-logo";
import { WalletAvatar } from "@/shared/brand/wallet-avatar";

type StepFaceProps = { step: SealedStep; named?: boolean; size?: number };

export function StepFace({ step, named = true, size = 40 }: StepFaceProps) {
  const recipient = stepRecipient(step);
  if (!recipient) return <TokenLogo token={step.kind === "swap" ? step.receive : "cUSDC"} size={size} />;
  return (
    <span className="relative inline-flex shrink-0">
      <WalletAvatar address={recipient} name={named ? step.label : undefined} size={size} />
      {step.kind === "bridge" && (
        <BrandLogo name={CHAIN_BRANDS[step.chain]} size={size * 0.48} className="absolute -right-1 -bottom-1" />
      )}
    </span>
  );
}
