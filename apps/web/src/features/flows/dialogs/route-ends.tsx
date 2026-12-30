import { shortenAddress, type Flow } from "@hushpot/domain";
import { TokenLogo } from "@/shared/brand/token-logo";
import { WalletAvatar } from "@/shared/brand/wallet-avatar";
import { PotMark } from "../ui/pot-mark";
import type { RouteEnd } from "../ui/route-strip";

export const BALANCE_END: RouteEnd = {
  face: <TokenLogo token="cUSDC" size={48} />,
  label: "Your balance",
  note: "Private cUSDC",
};

export function potEnd(flow: Flow): RouteEnd {
  return { face: <PotMark />, label: flow.name, note: "Pot" };
}

export function agentEnd(flow: Flow): RouteEnd {
  return {
    face: <WalletAvatar address={flow.agent} size={48} />,
    label: "Your agent",
    note: shortenAddress(flow.agent),
  };
}
