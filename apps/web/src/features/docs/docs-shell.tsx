import type { ReactNode } from "react";
import { DocsHeader } from "./docs-header";
import { DocsMenu } from "./docs-menu";
import { DocsSearch } from "./docs-search";
import { DocsTree } from "./docs-tree";

export function DocsShell({ children }: { children: ReactNode }) {
  return (
    <>
      <DocsHeader />
      <div className="lg:grid lg:grid-cols-[16.75rem_minmax(0,1fr)]">
        <DocsMenu />
        <aside className="sticky top-16 hidden h-[calc(100dvh-4rem)] flex-col border-r border-line lg:flex">
          <div className="px-4 pt-7 pb-4">
            <DocsSearch />
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto mask-b-from-90% px-4 pb-14">
            <DocsTree />
          </div>
        </aside>
        {children}
      </div>
    </>
  );
}
