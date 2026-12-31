import { stepRecipient, type SealedStep } from "@hushpot/domain";
import { TokenLogo } from "@/shared/brand/token-logo";
import { WalletAvatar } from "@/shared/brand/wallet-avatar";

type StepFaceProps = { step: SealedStep; named?: boolean; size?: number };

export function StepFace({ step, named = true, size = 40 }: StepFaceProps) {
  const recipient = stepRecipient(step);
  if (!recipient) return <TokenLogo token={step.kind === "swap" ? step.receive : "cUSDC"} size={size} />;
  return <WalletAvatar address={recipient} name={named ? step.label : undefined} size={size} />;
}
