import { CaretDownIcon } from "@phosphor-icons/react";
import { ConnectionDetails } from "@/features/agent-connection/connection-details";
import { AGENT_BRANDS } from "@/shared/brand/brands";
import { BrandLogo } from "@/shared/brand/brand-logo";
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

export function ConnectionPanel({ flowId }: { flowId: number }) {
  return (
    <Panel title="Connect your agent" note="One URL lets your AI agent prepare and run this flow, and no other.">
      <AgentWiring />
      <p className="pt-3 text-xs text-slate">Made for MCP clients such as Claude, Cursor, OpenCode and Windsurf.</p>
      <details className="group pt-3">
        <summary className="inline-flex h-11 list-none items-center gap-2 rounded-full bg-paper px-5 text-sm ring-1 ring-line-strong transition-colors ring-inset hover:bg-mist [&::-webkit-details-marker]:hidden">
          <span className="group-open:hidden">Show the MCP URL</span>
          <span className="hidden group-open:inline">Hide the MCP URL</span>
          <CaretDownIcon size={14} aria-hidden="true" className="transition-transform group-open:rotate-180" />
        </summary>
        <div className="pt-6">
          <ConnectionDetails flowId={flowId} />
        </div>
      </details>
    </Panel>
  );
}
