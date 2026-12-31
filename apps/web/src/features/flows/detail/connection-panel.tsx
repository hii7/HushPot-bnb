"use client";

import type { Flow } from "@hushpot/domain";
import { useState } from "react";
import { ConnectionDialog } from "@/features/agent-connection/connection-dialog";
import { AGENT_BRANDS } from "@/shared/brand/brands";
import { BrandLogo } from "@/shared/brand/brand-logo";
import { Button } from "@/shared/ui/button";
import { LogoMark } from "@/shared/ui/logo";
import { Panel } from "../ui/panel";

function Wire() {
  return (
    <svg aria-hidden="true" className="h-0.5 min-w-4 flex-1 text-seal" preserveAspectRatio="none">
      <line x1="0" y1="1" x2="100%" y2="1" stroke="currentColor" strokeWidth="1.5" className="animate-flow-dash" />
    </svg>
  );
}

function AgentWiring() {
  return (
    <div className="flex items-center gap-2 rounded-panel bg-seal-soft p-4 sm:gap-3 sm:px-6">
      <span className="flex shrink-0 -space-x-2">
        {AGENT_BRANDS.map((name) => (
          <BrandLogo key={name} name={name} size={36} named className="ring-2 ring-seal-soft" />
        ))}
      </span>
      <Wire />
      <BrandLogo name="mcp" size={44} named />
      <Wire />
      <span className="grid size-11 shrink-0 place-items-center rounded-full bg-paper">
        <LogoMark />
      </span>
    </div>
  );
}

export function ConnectionPanel({ flow }: { flow: Flow }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <Panel title="Connect your agent" note="One URL lets your AI agent prepare and run this flow, and no other.">
      <AgentWiring />
      <p className="py-3 text-xs text-slate">Made for MCP clients such as Claude, Cursor, OpenCode and Windsurf.</p>
      <Button onClick={() => setOpen(true)}>Show the MCP URL</Button>
      {open && <ConnectionDialog flow={flow} onClose={close} footer={<Button onClick={close}>Done</Button>} />}
    </Panel>
  );
}
