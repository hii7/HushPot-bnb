"use client";

import type { EarnStatus } from "@hushpot/application";
import { BrandLogo } from "@/shared/brand/brand-logo";
import { formatUsdt } from "@/shared/lib/format-usdt";
import { useEarnStore } from "@/shared/stores/earn-store";
import { NodeFrame, NodeIdentity, NodePlate, Port } from "./node-frame";

const EARN_ACCENT = "#26a17b";

const STATUS_WORDS: Record<EarnStatus, string> = {
  empty: "Nothing deposited",
  "in-review": "In review",
  earning: "Earning in Aave",
};

export function EarnCard({ selected }: { selected: boolean }) {
  const position = useEarnStore((state) => state.position);
  const holding = position !== null && position.status !== "empty";
  return (
    <NodeFrame
      glow={{ color: EARN_ACCENT, from: "bottom" }}
      logo={<BrandLogo name="usdt" size={20} />}
      title="Private Earn"
      badge="You sign"
      selected={selected}
      progress="idle"
    >
      <NodeIdentity
        emblem={<BrandLogo name="privacy-pools" size={30} />}
        title={holding ? formatUsdt(position.worth) : "Idle USDT"}
        detail={position ? STATUS_WORDS[position.status] : "Privacy Pools"}
        port={<Port color={EARN_ACCENT} label="Aave" trailing />}
      />
      <NodePlate>Separate from the MCP server</NodePlate>
    </NodeFrame>
  );
}
