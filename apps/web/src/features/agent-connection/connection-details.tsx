"use client";

import { describeAgentConnection } from "@hushpot/application";
import { useOrigin } from "@/shared/lib/use-origin";
import { CopyButton } from "@/shared/ui/copy-button";

const INSTRUCTIONS = [
  "Copy the MCP URL.",
  "Add it to Claude Code, Cursor or any MCP client.",
  "Ask your agent to run the flow. You approve before money moves.",
];

export function ConnectionDetails({ flowId }: { flowId: number }) {
  const connection = describeAgentConnection(useOrigin(), flowId);
  return (
    <div className="grid gap-6">
      <div className="grid gap-2">
        <p className="text-sm text-slate">MCP server URL</p>
        <div className="flex flex-col gap-2 sm:flex-row">
          <code className="flex min-h-11 min-w-0 flex-1 items-center rounded-control bg-mist px-3.5 py-2 font-mono text-xs break-all">
            {connection.url}
          </code>
          <CopyButton text={connection.url} label="Copy URL" />
        </div>
        <p className="text-xs text-slate">Preview: this URL is not live yet, so an agent cannot connect to it today.</p>
      </div>
      <ol className="grid gap-2 text-sm text-slate">
        {INSTRUCTIONS.map((instruction, index) => (
          <li key={instruction} className="flex gap-3">
            <span className="w-3 shrink-0 text-faint">{index + 1}</span>
            {instruction}
          </li>
        ))}
      </ol>
      <div className="grid gap-2">
        <div className="flex items-center justify-between gap-4">
          <p className="text-sm text-slate">Client config</p>
          <CopyButton text={connection.config} label="Copy JSON" variant="quiet" size="sm" />
        </div>
        <pre className="overflow-x-auto rounded-control bg-mist p-4 font-mono text-xs leading-relaxed">
          {connection.config}
        </pre>
      </div>
      <p className="border-t border-line pt-4 text-xs text-faint">
        The URL holds no keys. Only the agent wallet registered on this flow can run it.
      </p>
    </div>
  );
}
