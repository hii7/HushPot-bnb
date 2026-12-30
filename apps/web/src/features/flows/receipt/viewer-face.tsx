import { GlobeHemisphereWestIcon } from "@phosphor-icons/react";
import type { Address, Flow } from "@hushpot/domain";
import { WalletAvatar } from "@/shared/brand/wallet-avatar";
import type { ReceiptViewer } from "./viewers";

const VIEWER_WALLETS: Record<ReceiptViewer, (flow: Flow) => Address | null> = {
  owner: (flow) => flow.owner,
  accountant: (flow) => flow.accountant,
  agent: (flow) => flow.agent,
  public: () => null,
};

export function ViewerFace({ viewer, flow }: { viewer: ReceiptViewer; flow: Flow }) {
  const wallet = VIEWER_WALLETS[viewer](flow);
  if (wallet) return <WalletAvatar address={wallet} size={44} className="ring-2 ring-white" />;
  return (
    <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-full bg-paper text-seal">
      <GlobeHemisphereWestIcon size={24} />
    </span>
  );
}
