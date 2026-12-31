import { shortenAddress, type Address } from "@hushpot/domain";
import { ILLUSTRATION_WALLETS } from "@/shared/brand/illustration-wallets";
import { StepLogo } from "@/shared/brand/brand-logo";
import { TokenLogo } from "@/shared/brand/token-logo";
import { WalletAvatar } from "@/shared/brand/wallet-avatar";
import { SealedAmount } from "@/shared/ui/sealed-amount";

const PLAN: readonly { recipient: Address; amount: bigint | null }[] = [
  { recipient: ILLUSTRATION_WALLETS.budi, amount: null },
  { recipient: ILLUSTRATION_WALLETS.sari, amount: null },
  { recipient: ILLUSTRATION_WALLETS.joko, amount: null },
  { recipient: ILLUSTRATION_WALLETS.supplier, amount: 420_000_000n },
];

export function PlanCard() {
  return (
    <ol className="overflow-hidden rounded-panel text-sm ring-1 ring-line">
      {PLAN.map(({ recipient, amount }, index) => (
        <li key={recipient} className="flex min-h-13 items-center gap-1.5 border-b border-line px-2.5 sm:gap-2.5 sm:px-3 last:border-b-0">
          <span className="grid size-8 shrink-0 place-items-center rounded-full bg-pay">
            <StepLogo kind="pay" size={24} />
          </span>
          <span className="hidden text-slate sm:block">Step {index + 1}</span>
          <WalletAvatar address={recipient} size={22} className="sm:ml-2" />
          <span className="font-mono text-xs whitespace-nowrap">{shortenAddress(recipient)}</span>
          <span className="ml-auto flex items-center gap-2">
            <SealedAmount value={amount} seed={recipient} showToken={false} />
            <TokenLogo token="cUSDC" size={20} />
          </span>
        </li>
      ))}
    </ol>
  );
}
