"use client";

import { SidebarSimpleIcon } from "@phosphor-icons/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { DOCS_SITE_LINKS } from "./docs-links";
import { DocsSearch } from "./docs-search";
import { DocsTree } from "./docs-tree";

export function DocsMenu() {
  const pathname = usePathname();
  const [openedOn, setOpenedOn] = useState<string | null>(null);
  const open = openedOn === pathname;
  return (
    <div className="grid gap-4 border-b border-line px-5 py-3 lg:hidden">
      <div className="flex gap-2">
        <button
          type="button"
          aria-label="Browse the docs"
          aria-expanded={open}
          onClick={() => setOpenedOn(open ? null : pathname)}
          className="grid size-9 shrink-0 place-items-center rounded-control ring-1 ring-line-strong transition-colors ring-inset hover:bg-mist"
        >
          <SidebarSimpleIcon size={18} />
        </button>
        <DocsSearch />
      </div>
      {open && (
        <div className="grid gap-4 pb-3">
          <DocsTree />
          <ul className="grid gap-0.5 border-t border-line pt-4 md:hidden">
            {DOCS_SITE_LINKS.filter(({ href }) => href !== "/docs").map(({ href, label }) => (
              <li key={href}>
                <Link href={href} className="flex h-9 items-center px-2 text-sm text-slate hover:text-ink">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
