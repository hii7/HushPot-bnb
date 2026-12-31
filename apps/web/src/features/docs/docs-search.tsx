"use client";

import { MagnifyingGlassIcon } from "@phosphor-icons/react";
import clsx from "clsx";
import { useRouter } from "next/navigation";
import { useEffect, useState, type KeyboardEvent } from "react";
import { Dialog } from "@/shared/ui/dialog";
import { TextField } from "@/shared/ui/field";
import { searchDocs, type SearchEntry } from "./model/search";

const INDEX_URL = "/docs/search.json";

function SearchDialog({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const [entries, setEntries] = useState<SearchEntry[] | null>(null);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [failed, setFailed] = useState(false);
  const hits = entries ? searchDocs(entries, query) : [];

  useEffect(() => {
    const loading = new AbortController();
    fetch(INDEX_URL, { signal: loading.signal })
      .then((response) => response.json() as Promise<SearchEntry[]>)
      .then(setEntries)
      .catch(() => !loading.signal.aborted && setFailed(true));
    return () => loading.abort();
  }, []);

  function open(href: string | undefined) {
    if (!href) return;
    onClose();
    router.push(href);
  }

  function steer(event: KeyboardEvent) {
    if (event.key === "Enter") open(hits[active]?.href);
    else if (event.key === "ArrowDown") setActive(Math.min(active + 1, hits.length - 1));
    else if (event.key === "ArrowUp") setActive(Math.max(active - 1, 0));
    else return;
    event.preventDefault();
  }

  return (
    <Dialog title="Search docs" onClose={onClose}>
      <div className="grid gap-4 pb-2">
        <TextField
          data-autofocus
          label="Find a page"
          type="search"
          placeholder="Try approval, signer or cap"
          leading={<MagnifyingGlassIcon size={18} className="text-faint" />}
          value={query}
          onKeyDown={steer}
          onChange={(event) => {
            setQuery(event.target.value);
            setActive(0);
          }}
        />
        <ul aria-label="Results" className="grid gap-1">
          {hits.map(({ href, group, title, excerpt }, index) => (
            <li key={href}>
              <button
                type="button"
                onClick={() => open(href)}
                onPointerMove={() => setActive(index)}
                className={clsx("grid w-full gap-0.5 rounded-control px-3 py-2.5 text-left", index === active && "bg-mist")}
              >
                <span className="flex items-baseline justify-between gap-4 text-sm">
                  {title}
                  <span className="shrink-0 text-xs text-faint">{group}</span>
                </span>
                <span className="line-clamp-2 text-xs text-slate">{excerpt}</span>
              </button>
            </li>
          ))}
        </ul>
        <p role="status" className="text-sm text-slate empty:hidden">
          {failed ? "Search could not load. Check your connection and try again." : entries && hits.length === 0 ? `Nothing found for “${query}”.` : ""}
        </p>
      </div>
    </Dialog>
  );
}

export function DocsSearch() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const listening = new AbortController();
    window.addEventListener(
      "keydown",
      (event) => {
        if (event.key.toLowerCase() !== "k" || !(event.metaKey || event.ctrlKey)) return;
        event.preventDefault();
        setOpen(true);
      },
      { signal: listening.signal },
    );
    return () => listening.abort();
  }, []);

  return (
    <>
      <button
        type="button"
        aria-keyshortcuts="Meta+K Control+K"
        onClick={() => setOpen(true)}
        className="flex h-9 w-full items-center gap-2 rounded-control bg-paper pr-1.5 pl-3 text-sm text-faint ring-1 ring-line-strong transition-colors ring-inset hover:text-ink"
      >
        <MagnifyingGlassIcon size={16} aria-hidden="true" />
        Search docs
        <kbd className="ml-auto hidden rounded-md bg-mist px-1.5 py-0.5 font-sans text-xs text-slate ring-1 ring-line lg:block">⌘K</kbd>
      </button>
      {open && <SearchDialog onClose={() => setOpen(false)} />}
    </>
  );
}
