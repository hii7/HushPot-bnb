"use client";

import { isPublishable, reviewDraft } from "@hushpot/domain";
import { PlayIcon } from "@phosphor-icons/react";
import { useState } from "react";
import { useNoticeStore } from "@/shared/stores/notice-store";
import { useWalletStore } from "@/shared/stores/wallet-store";
import { NetworkChip } from "@/shared/brand/network-chip";
import { Button } from "@/shared/ui/button";
import { StatusLabel } from "@/shared/ui/status-label";
import { useBuilderStore } from "../builder-store";
import { IssueMenu } from "./issue-menu";

type ToolbarProps = { busy: boolean; onSimulate: () => void; onPublish: () => void; onShowConnection: () => void };

export function Toolbar({ busy, onSimulate, onPublish, onShowConnection }: ToolbarProps) {
  const draft = useBuilderStore((state) => state.draft);
  const published = useBuilderStore((state) => state.published !== null);
  const previewing = useBuilderStore((state) => state.preview !== null);
  const editDraft = useBuilderStore((state) => state.editDraft);
  const walletStatus = useWalletStore((state) => state.status);
  const connect = useWalletStore((state) => state.connect);
  const switchNetwork = useWalletStore((state) => state.switchNetwork);
  const notify = useNoticeStore((state) => state.notify);
  const [issuesOpen, setIssuesOpen] = useState(false);

  function simulate() {
    if (isPublishable(reviewDraft(draft))) onSimulate();
    else setIssuesOpen(true);
  }

  function requestPublish() {
    if (!isPublishable(reviewDraft(draft))) return setIssuesOpen(true);
    if (walletStatus === "ready") return onPublish();
    if (walletStatus === "disconnected") return void connect();
    if (walletStatus === "wrong-network") return void switchNetwork();
    if (walletStatus === "missing") return notify("Install a browser wallet such as MetaMask to publish", "stop");
    if (walletStatus === "not-live") notify("The HushPot contract is not on testnet yet, so nothing can be published", "stop");
  }

  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 bg-board px-5 py-2.5 max-[900px]:border-b max-[900px]:border-line min-[900px]:grid min-[900px]:h-16 min-[900px]:grid-cols-[1fr_auto_1fr] min-[900px]:px-4 min-[900px]:py-0">
      <h1 className="sr-only">New flow</h1>
      <input
        aria-label="Flow name"
        value={draft.name}
        maxLength={48}
        disabled={published || busy}
        placeholder="Name this flow"
        autoComplete="off"
        onChange={(event) => editDraft({ name: event.target.value })}
        className="-ml-1 h-11 min-w-0 flex-1 rounded-control px-2 text-lg tracking-tight text-ellipsis transition-colors placeholder:text-faint enabled:hover:bg-mist focus-visible:bg-mist min-[900px]:field-sizing-content min-[900px]:max-w-80 min-[900px]:min-w-40 min-[900px]:text-center min-[900px]:text-base"
      />
      <div className="order-last flex min-h-10 w-full items-center gap-2 min-[900px]:order-first min-[900px]:w-auto">
        <NetworkChip className="lg:hidden" />
        {published ? (
          <StatusLabel tone="seal">Published and encrypted</StatusLabel>
        ) : (
          <IssueMenu open={issuesOpen} onOpenChange={setIssuesOpen} />
        )}
      </div>
      {published ? (
        <Button data-tour="show-url" className="justify-self-end" onClick={onShowConnection}>Show MCP URL</Button>
      ) : (
        <div className="flex gap-2 justify-self-end">
          <Button
            data-tour="simulate"
            variant="secondary"
            icon={<PlayIcon size={16} weight="fill" />}
            aria-label="Simulate"
            disabled={draft.steps.length === 0 || previewing || busy}
            onClick={simulate}
            className="bg-mist! ring-rim/10! hover:bg-well! max-sm:w-11 max-sm:px-0!"
          >
            <span className="max-sm:hidden">Simulate</span>
          </Button>
          <Button data-tour="export" onClick={requestPublish} busy={busy}>
            {busy ? "Exporting" : "Export MCP"}
          </Button>
        </div>
      )}
    </div>
  );
}
