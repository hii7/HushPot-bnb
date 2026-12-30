import { shortenAddress, type Address } from "@hushpot/domain";
import { WalletAvatar } from "@/shared/brand/wallet-avatar";

type WalletLineProps = { address: Address; title: string; size?: number };

export function WalletLine({ address, title, size = 36 }: WalletLineProps) {
  return (
    <span className="flex min-w-0 items-center gap-3">
      <WalletAvatar address={address} size={size} />
      <span className="grid min-w-0">
        <span className="truncate text-sm">{title}</span>
        <span className="font-mono text-xs text-slate">{shortenAddress(address)}</span>
      </span>
    </span>
  );
}
