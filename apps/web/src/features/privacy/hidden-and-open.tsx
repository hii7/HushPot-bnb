import { shortenAddress } from "@hushpot/domain";
import { WalletAvatar } from "@/shared/brand/wallet-avatar";
import { TokenLogo } from "@/shared/brand/token-logo";
import { SealedAmount } from "@/shared/ui/sealed-amount";
import { SAMPLE_PAYMENT } from "./sample-payment";

const ROW = "flex items-center justify-between gap-3 px-4 py-3";

export function HiddenAndOpen() {
  const { to, date } = SAMPLE_PAYMENT;
  return (
    <dl className="mt-auto divide-y divide-line rounded-panel bg-paper text-sm text-ink shadow-float">
      <div className={ROW}>
        <dt className="text-slate">Amount, hidden</dt>
        <dd className="flex items-center gap-2.5">
          <SealedAmount value={null} seed="sample-payment" showToken={false} />
          <TokenLogo token="cUSDC" size={22} />
        </dd>
      </div>
      <div className={ROW}>
        <dt className="text-slate">Wallet, public</dt>
        <dd className="flex items-center gap-2.5 font-mono text-xs whitespace-nowrap">
          {shortenAddress(to)}
          <WalletAvatar address={to} size={22} />
        </dd>
      </div>
      <div className={ROW}>
        <dt className="text-slate">Date, public</dt>
        <dd>{date}</dd>
      </div>
    </dl>
  );
}
