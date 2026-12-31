"use client";

import { FileTextIcon } from "@phosphor-icons/react";
import clsx from "clsx";
import { useEffect, useState } from "react";
import { CopyIconButton } from "./copy-icon-button";
import type { Heading } from "./model/headings";

type DocsOutlineProps = { headings: readonly Heading[]; markdown: string; rawUrl: string };

function useVisibleHeadings(headings: readonly Heading[]): ReadonlySet<string> {
  const [visible, setVisible] = useState<ReadonlySet<string>>(() => new Set());

  useEffect(() => {
    const inView = new Set<string>();
    const observer = new IntersectionObserver(
      (changes) => {
        for (const { target, isIntersecting } of changes) {
          if (isIntersecting) inView.add(target.id);
          else inView.delete(target.id);
        }
        if (inView.size > 0) setVisible(new Set(inView));
      },
      { rootMargin: "-80px 0px -10% 0px" },
    );
    for (const { id } of headings) {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    }
    return () => observer.disconnect();
  }, [headings]);

  return visible;
}

export function DocsOutline({ headings, markdown, rawUrl }: DocsOutlineProps) {
  const visible = useVisibleHeadings(headings);
  return (
    <aside className="sticky top-24 hidden max-h-[calc(100dvh-8rem)] w-56 shrink-0 overflow-y-auto xl:block">
      <div className="flex items-center justify-between pb-2">
        <p id="docs-outline" className="text-sm">
          On this page
        </p>
        <span className="flex">
          <CopyIconButton text={markdown} label="Copy as Markdown" />
          <a
            href={rawUrl}
            title="View raw Markdown"
            aria-label="View raw Markdown"
            className="grid size-8 place-items-center rounded-control text-slate transition-colors hover:bg-ink/7 hover:text-ink"
          >
            <FileTextIcon size={16} />
          </a>
        </span>
      </div>
      <ul aria-labelledby="docs-outline">
        {headings.map(({ id, text }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              className={clsx(
                "block border-l-2 py-1.5 pl-3 text-xs transition-colors",
                visible.has(id) ? "border-ink text-ink" : "border-line text-slate hover:text-ink",
              )}
            >
              {text}
            </a>
          </li>
        ))}
      </ul>
    </aside>
  );
}
