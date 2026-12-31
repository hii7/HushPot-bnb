import { ArrowLeftIcon, ArrowRightIcon, CaretRightIcon } from "@phosphor-icons/react/ssr";
import clsx from "clsx";
import Link from "next/link";
import { DocsMarkdown } from "./docs-markdown";
import { DocsOutline } from "./docs-outline";
import { readHeadings } from "./model/headings";
import { docsHref, findGroup, neighboursOf, rawHref, type DocsPage } from "./model/navigation";
import { asMarkdownFile, readDocs } from "./model/source";

function PagerLink({ page, forward }: { page: DocsPage; forward: boolean }) {
  return (
    <Link
      href={docsHref(page)}
      rel={forward ? "next" : "prev"}
      className={clsx(
        "grid gap-1 rounded-panel p-4 text-sm ring-1 ring-line transition-colors hover:bg-mist",
        forward && "justify-items-end text-right sm:col-start-2",
      )}
    >
      <span className="flex items-center gap-1.5 text-slate">
        {!forward && <ArrowLeftIcon size={14} aria-hidden="true" />}
        {forward ? "Next" : "Previous"}
        {forward && <ArrowRightIcon size={14} aria-hidden="true" />}
      </span>
      {page.title}
    </Link>
  );
}

export function DocsArticle({ page }: { page: DocsPage }) {
  const markdown = readDocs(page);
  const { previous, next } = neighboursOf(page);
  return (
    <div className="mx-auto flex w-full max-w-[74rem] min-w-0 gap-12 px-5 pt-8 pb-20 sm:px-8 lg:px-14 xl:px-12">
      <main className="min-w-0 flex-1">
        {page.slug && (
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 pb-3 text-xs text-slate">
            <Link href="/docs" className="hover:text-ink">
              Docs
            </Link>
            <CaretRightIcon size={12} aria-hidden="true" />
            {findGroup(page)?.title}
          </nav>
        )}
        <h1 className="text-[clamp(1.875rem,3vw,2.375rem)] leading-[1.15] tracking-[-0.045em]">{page.title}</h1>
        <p className="mt-3 max-w-[43rem] text-lg text-pretty text-slate">{page.description}</p>
        <div className="mt-9 [&>:first-child]:mt-0">
          <DocsMarkdown>{markdown}</DocsMarkdown>
        </div>
        <nav aria-label="More pages" className="mt-16 grid gap-3 border-t border-line pt-8 sm:grid-cols-2">
          {previous && <PagerLink page={previous} forward={false} />}
          {next && <PagerLink page={next} forward />}
        </nav>
      </main>
      <DocsOutline headings={readHeadings(markdown)} markdown={asMarkdownFile(page)} rawUrl={rawHref(page)} />
    </div>
  );
}
