"use client";

import { CaretDownIcon } from "@phosphor-icons/react";
import clsx from "clsx";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { DOCS_GROUPS, docsHref, type DocsPage } from "./model/navigation";

function PageLink({ page, nested }: { page: DocsPage; nested: boolean }) {
  const active = usePathname() === docsHref(page);
  return (
    <li>
      <Link
        href={docsHref(page)}
        aria-current={active ? "page" : undefined}
        className={clsx(
          "flex min-h-9 items-center rounded-control py-1.5 pr-2 text-sm transition-colors",
          nested ? "pl-5" : "pl-2",
          active ? "bg-ink/7 text-ink" : "text-slate hover:text-ink",
        )}
      >
        {page.title}
      </Link>
    </li>
  );
}

export function DocsTree() {
  return (
    <nav aria-label="Documentation" className="grid gap-1">
      {DOCS_GROUPS.map(({ title, pages }, index) =>
        index === 0 ? (
          <div key={title} className="grid gap-0.5">
            <p className="flex h-9 items-center px-2 text-sm text-ink">{title}</p>
            <ul className="grid gap-0.5">
              {pages.map((page) => (
                <PageLink key={page.slug} page={page} nested={false} />
              ))}
            </ul>
          </div>
        ) : (
          <details key={title} open className="group">
            <summary className="flex h-9 list-none items-center justify-between rounded-control px-2 text-sm text-slate transition-colors hover:text-ink [&::-webkit-details-marker]:hidden">
              {title}
              <CaretDownIcon size={14} aria-hidden="true" className="-rotate-90 transition-transform group-open:rotate-0" />
            </summary>
            <ul className="relative grid gap-0.5 before:absolute before:inset-y-1 before:left-2.5 before:w-px before:bg-line">
              {pages.map((page) => (
                <PageLink key={page.slug} page={page} nested />
              ))}
            </ul>
          </details>
        ),
      )}
    </nav>
  );
}
