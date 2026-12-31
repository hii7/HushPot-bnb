"use client";

import { shortenAddress } from "@hushpot/domain";
import { RobotIcon, ShieldCheckIcon } from "@phosphor-icons/react";
import { BrandLogo } from "@/shared/brand/brand-logo";
import { useBuilderStore } from "../builder-store";
import { AgentLogos, WalletEmblem } from "./emblems";
import { NodeFrame, NodeIdentity, NodePlate, Port, type Glow } from "./node-frame";
import { useProgress } from "./use-progress";

const TRIGGER_GLOW: Glow = { color: "#f2e14c", from: "bottom" };
const SERVER_GLOW: Glow = { color: "#5aa9ff", blend: "#f07ad0", from: "top" };

const TOOLS = [
  { name: "preview", color: "#f2e14c" },
  { name: "run", color: "#63d69e" },
  { name: "status", color: "#5aa9ff" },
] as const;

export function TriggerCard({ selected }: { selected: boolean }) {
  const agent = useBuilderStore((state) => state.draft.agent);
  return (
    <NodeFrame
      glow={TRIGGER_GLOW}
      alwaysLit
      logo={
        <span className="grid size-5 place-items-center rounded-full bg-rim/14">
          <RobotIcon size={13} weight="fill" />
        </span>
      }
      title="Agent trigger"
      selected={selected}
      progress={useProgress(0)}
    >
      <NodeIdentity
        emblem={<WalletEmblem address={agent} size={30} />}
        title="Agent wallet"
        detail={agent ? shortenAddress(agent) : "Not chosen yet"}
      />
      <NodePlate>
        <ShieldCheckIcon size={16} weight="fill" className="text-ok" />
        You approve each run
      </NodePlate>
    </NodeFrame>
  );
}

export function OutputCard({ chainIndex, selected }: { chainIndex: number; selected: boolean }) {
  const progress = useProgress(chainIndex);
  const publishedId = useBuilderStore((state) => state.published?.id ?? null);
  const live = publishedId !== null && progress !== "idle";
  return (
    <NodeFrame
      glow={SERVER_GLOW}
      alwaysLit
      logo={<BrandLogo name="mcp" size={20} />}
      title="MCP server"
      selected={selected}
      progress={progress}
    >
      <span className="flex h-9 items-center justify-between px-1">
        <span className="sr-only">Tools: </span>
        {TOOLS.map(({ name, color }) => (
          <Port key={name} color={color} label={name} />
        ))}
      </span>
      <NodePlate>
        <AgentLogos />
        {live ? <span className="font-mono text-ink">/api/mcp/{publishedId}/…</span> : "Not published"}
      </NodePlate>
    </NodeFrame>
  );
}
