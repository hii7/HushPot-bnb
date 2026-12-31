"use client";

import type { EarnStatus } from "@hushpot/application";
import { formatAmount } from "@hushpot/domain";
import type { ComponentType } from "react";
import { BrandLogo } from "@/shared/brand/brand-logo";
import { TokenLogo } from "@/shared/brand/token-logo";
import { formatUnits } from "@/shared/lib/token-units";
import { formatUsdt } from "@/shared/lib/format-usdt";
import { useBridgeStore } from "@/shared/stores/bridge-store";
import { useEarnStore } from "@/shared/stores/earn-store";
import { EXTRAS, type ExtraId } from "./extras";
import { NodeFrame, NodeIdentity, NodePlate, Port } from "./node-frame";

const CENT = 10_000n;

const STATUS_WORDS: Record<EarnStatus, string> = {
  empty: "Nothing deposited",
  "in-review": "In review",
  earning: "Earning in Aave",
};

function EarnIdentity() {
  const { accent, yields } = EXTRAS["private-earn"];
  const position = useEarnStore((state) => state.position);
  const holding = position !== null && position.status !== "empty";
  return (
    <NodeIdentity
      emblem={<BrandLogo name="privacy-pools" size={30} />}
      title={holding ? formatUsdt(position.worth) : "Idle USDT"}
      detail={position ? STATUS_WORDS[position.status] : "Privacy Pools"}
      port={<Port color={accent} label={yields} trailing />}
    />
  );
}

function BridgeIdentity() {
  const { accent, yields } = EXTRAS["private-bridge"];
  const quote = useBridgeStore((state) => state.quote);
  const isPrivate = useBridgeStore((state) => state.arrival?.isPrivate ?? false);
  const arrives = quote && `${formatAmount(quote.arrives - (quote.arrives % CENT), "cUSDC")} cUSDC`;
  return (
    <NodeIdentity
      emblem={<TokenLogo token="cUSDC" size={30} />}
      title={quote ? `${formatUnits(quote.order.amount, quote.order.token.decimals)} ${quote.order.token.symbol}` : "Any token"}
      detail={arrives ? (isPrivate ? `${arrives}, private` : `Arrives as ${arrives}`) : "NEAR Intents"}
      port={<Port color={accent} label={yields} trailing />}
    />
  );
}

const IDENTITIES: Record<ExtraId, ComponentType> = {
  "private-earn": EarnIdentity,
  "private-bridge": BridgeIdentity,
};

export function ExtraCard({ id, selected }: { id: ExtraId; selected: boolean }) {
  const { accent, logo, title } = EXTRAS[id];
  const Identity = IDENTITIES[id];
  return (
    <NodeFrame
      glow={{ color: accent, from: "bottom" }}
      logo={<BrandLogo name={logo} size={20} />}
      title={title}
      badge="You sign"
      selected={selected}
      progress="idle"
    >
      <Identity />
      <NodePlate>Separate from the MCP server</NodePlate>
    </NodeFrame>
  );
}
