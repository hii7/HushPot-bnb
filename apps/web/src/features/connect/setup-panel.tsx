"use client";

import { describeAgentConnection } from "@hushpot/application";
import { KeyIcon } from "@phosphor-icons/react";
import type { BrandName } from "@/shared/brand/brands";
import { useOrigin } from "@/shared/lib/use-origin";
import { CopyButton } from "@/shared/ui/copy-button";
import { describeClientSetup } from "./client-setup";

export function SetupPanel({ client, flowId }: { client: BrandName; flowId: number }) {
  const connection = describeAgentConnection(useOrigin(), flowId);
  const { instruction, text, copyLabel } = describeClientSetup(client, connection);
  return (
    <div className="grid gap-5">
      <div className="grid gap-4 rounded-panel bg-slab p-5 text-white">
        <p className="text-sm">{instruction}</p>
        <code className="min-h-16 font-mono text-sm leading-relaxed wrap-anywhere whitespace-pre-wrap">{text}</code>
        <CopyButton key={text} text={text} label={copyLabel} variant="secondary" className="justify-self-start" />
      </div>
      {text !== connection.url && (
        <div className="flex items-center justify-between gap-3 rounded-panel bg-mist py-2 pr-2 pl-4">
          <div className="min-w-0">
            <p className="text-xs text-slate">MCP URL</p>
            <code className="block font-mono text-xs break-all">{connection.url}</code>
          </div>
          <CopyButton key={connection.url} text={connection.url} label="Copy URL" variant="secondary" />
        </div>
      )}
      <p className="flex gap-2.5 text-sm text-pretty text-slate">
        <KeyIcon size={18} aria-hidden="true" className="mt-px shrink-0" />
        The URL holds no keys. Only the agent wallet registered on this flow can run it.
      </p>
      <p className="border-t border-line pt-4 text-xs text-slate">
        To send runs, your agent also needs the HushPot signer on your computer. The setup is on the flow page.
      </p>
    </div>
  );
}
