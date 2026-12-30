import { isAddress, type Address, type BridgeChain, type TokenSymbol } from "@hushpot/domain";
import { UserPlusIcon } from "@phosphor-icons/react/ssr";
import clsx from "clsx";
import { BrandLogo } from "@/shared/brand/brand-logo";
import { AGENT_BRANDS, CHAIN_BRANDS } from "@/shared/brand/brands";
import { TokenLogo } from "@/shared/brand/token-logo";
import { WalletAvatar } from "@/shared/brand/wallet-avatar";

export function WalletEmblem({ address, name, size }: { address: Address | null; name?: string; size: number }) {
  if (address && isAddress(address)) return <WalletAvatar address={address} name={name} size={size} />;
  return (
    <span
      aria-hidden="true"
      className="grid shrink-0 place-items-center rounded-full border border-dashed border-field bg-paper text-slate"
      style={{ width: size, height: size }}
    >
      <UserPlusIcon size={size * 0.5} />
    </span>
  );
}

export function PairEmblem({ from, to, size }: { from: TokenSymbol; to: TokenSymbol; size: number }) {
  const each = Math.round(size * 0.72);
  return (
    <span aria-hidden="true" className="relative shrink-0" style={{ width: size, height: size }}>
      <span className="absolute top-0 left-0 flex">
        <TokenLogo token={from} size={each} />
      </span>
      <span className="absolute right-0 bottom-0 flex rounded-full ring-2 ring-paper">
        <TokenLogo token={to} size={each} />
      </span>
    </span>
  );
}

export function ChainEmblem({ chain, size }: { chain: BridgeChain; size: number }) {
  return <BrandLogo name={CHAIN_BRANDS[chain]} size={size} />;
}

export function AgentLogos({ size = 20, className }: { size?: number; className?: string }) {
  return (
    <span aria-hidden="true" className={clsx("flex shrink-0", className)}>
      {AGENT_BRANDS.map((brand, index) => (
        <BrandLogo key={brand} name={brand} size={size} className={index > 0 ? "-ml-1.5" : undefined} />
      ))}
    </span>
  );
}
