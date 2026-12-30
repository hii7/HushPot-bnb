import { CheckCircleIcon } from "@phosphor-icons/react/ssr";
import { StepLogo } from "@/shared/brand/brand-logo";
import { TokenLogo } from "@/shared/brand/token-logo";
import { WalletAvatar } from "@/shared/brand/wallet-avatar";
import { SealedAmount } from "@/shared/ui/sealed-amount";
import { SAMPLE_PAYMENT } from "./sample-payment";

export function OwnerCard() {
  const { to, name, flow, amount, date } = SAMPLE_PAYMENT;
  return (
    <article aria-labelledby="owner-view" className="rounded-panel bg-paper p-2 shadow-float">
      <div className="grid gap-6 rounded-panel bg-earn p-5 sm:p-6">
        <h3 id="owner-view" className="text-sm">
          What you see as the owner
        </h3>
        <div className="flex items-center gap-3.5">
          <WalletAvatar address={to} name={name} size={52} className="ring-4 ring-white" />
          <div>
            <p className="text-xl tracking-[-0.04em]">{name}</p>
            <p className="text-sm text-slate">A name kept on your device</p>
          </div>
        </div>
        <p className="flex items-center gap-5 text-[clamp(2.5rem,4.6vw,4rem)] leading-none tracking-[-0.055em]">
          <TokenLogo token="cUSDC" size={44} />
          <SealedAmount value={amount} seed="sample-payment" showToken={false} />
        </p>
      </div>
      <dl className="grid gap-3 px-4 py-4 text-sm sm:px-5">
        <div className="flex items-center justify-between gap-4">
          <dt className="text-slate">Flow</dt>
          <dd className="flex items-center gap-2">
            <StepLogo kind="pay" size={24} />
            {flow}
          </dd>
        </div>
        <div className="flex items-center justify-between gap-4">
          <dt className="text-slate">Date</dt>
          <dd>{date}</dd>
        </div>
        <div className="flex items-center justify-between gap-4">
          <dt className="text-slate">Result</dt>
          <dd className="flex items-center gap-1.5 text-ok">
            <CheckCircleIcon size={18} weight="fill" aria-hidden="true" />
            Paid in full
          </dd>
        </div>
      </dl>
    </article>
  );
}
