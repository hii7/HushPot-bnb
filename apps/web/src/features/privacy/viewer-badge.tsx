import type { Address, Viewer } from "@hushpot/domain";
import { GlobeHemisphereWestIcon } from "@phosphor-icons/react/ssr";
import { previewAccounts } from "@/composition/preview-accounts";
import { BrandLogo } from "@/shared/brand/brand-logo";
import { WalletAvatar } from "@/shared/brand/wallet-avatar";

const VIEWER_WALLETS: Partial<Record<Viewer, Address>> = {
  recipient: previewAccounts.budi,
  accountant: previewAccounts.accountant,
  owner: previewAccounts.owner,
};

export function ViewerBadge({ viewer, size = 40 }: { viewer: Viewer; size?: number }) {
  const wallet = VIEWER_WALLETS[viewer];
  if (wallet) return <WalletAvatar address={wallet} size={size} />;
  if (viewer === "agent") return <BrandLogo name="mcp" size={size} />;
  return (
    <span
      aria-hidden="true"
      className="inline-grid shrink-0 place-items-center rounded-full bg-line text-slate"
      style={{ width: size, height: size }}
    >
      <GlobeHemisphereWestIcon size={size * 0.55} />
    </span>
  );
}
