"use client";

import type { BridgeToken } from "@hushpot/application";
import { CheckIcon, MagnifyingGlassIcon } from "@phosphor-icons/react";
import clsx from "clsx";
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { Dialog } from "@/shared/ui/dialog";
import { TextField } from "@/shared/ui/field";
import { CoinLogo } from "./coin-logo";
import { findTokens } from "./find-tokens";

const MOVES: Partial<Record<string, number>> = { ArrowDown: 1, ArrowUp: -1 };
const POPULAR = ["ETH", "SOL", "BTC", "USDC", "USDT"];

type TokenDialogProps = {
  tokens: readonly BridgeToken[] | null;
  value: BridgeToken | null;
  onPick: (token: BridgeToken) => void;
  onClose: () => void;
};

export function TokenDialog({ tokens, value, onPick, onClose }: TokenDialogProps) {
  const listId = useId();
  const list = useRef<HTMLUListElement>(null);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const matches = tokens ? findTokens(tokens, query) : [];

  useEffect(() => {
    list.current?.querySelector('[data-active="true"]')?.scrollIntoView({ block: "nearest" });
  }, [active, query]);

  function search(next: string) {
    setQuery(next);
    setActive(0);
  }

  function steer(event: KeyboardEvent) {
    const move = MOVES[event.key];
    if (!move && event.key !== "Enter") return;
    event.preventDefault();
    const chosen = matches[active];
    if (move && chosen) setActive((active + move + matches.length) % matches.length);
    else if (!move && chosen) onPick(chosen);
  }

  return (
    <Dialog title="Choose a token" description="More than 150 tokens on 31 chains" onClose={onClose} className="max-w-112">
      <div className="grid gap-3">
        <TextField
          label="Search"
          placeholder="Token or chain"
          role="combobox"
          data-autofocus
          aria-expanded
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={matches[active] ? `${listId}-${active}` : undefined}
          leading={<MagnifyingGlassIcon size={18} className="text-slate" />}
          value={query}
          onChange={(event) => search(event.target.value)}
          onKeyDown={steer}
        />
        <div className="flex flex-wrap gap-1.5">
          {POPULAR.map((symbol) => (
            <button
              key={symbol}
              type="button"
              aria-pressed={query === symbol}
              onClick={() => search(query === symbol ? "" : symbol)}
              className="h-9 rounded-full px-3 text-sm ring-1 ring-line-strong ring-inset transition-colors hover:bg-mist aria-pressed:bg-ink aria-pressed:text-paper"
            >
              {symbol}
            </button>
          ))}
        </div>
        <p role="status" className="sr-only">
          {matches.length} tokens
        </p>
        <ul
          ref={list}
          id={listId}
          role="listbox"
          aria-label="Tokens"
          onMouseDown={(event) => event.preventDefault()}
          className="-mx-2 h-[min(23rem,45dvh)] overflow-y-auto overscroll-contain"
        >
          {matches.map((token, index) => (
            <li
              key={token.id}
              id={`${listId}-${index}`}
              role="option"
              aria-selected={token.id === value?.id}
              data-active={index === active}
              onClick={() => onPick(token)}
              className={clsx(
                "flex min-h-14 cursor-pointer items-center gap-3 rounded-control px-2 hover:bg-mist",
                index === active && "bg-mist",
              )}
            >
              <CoinLogo token={token} size={34} />
              <span className="grid min-w-0 flex-1">
                <span className="truncate text-sm">{token.symbol}</span>
                <span className="truncate text-xs text-slate">{token.chain}</span>
              </span>
              {token.id === value?.id && <CheckIcon size={18} aria-hidden="true" className="shrink-0 text-seal" />}
            </li>
          ))}
          {matches.length === 0 && (
            <li role="presentation" className="px-2 py-3 text-sm text-slate">
              {tokens ? "No token or chain by that name" : "Loading the list"}
            </li>
          )}
        </ul>
      </div>
    </Dialog>
  );
}
