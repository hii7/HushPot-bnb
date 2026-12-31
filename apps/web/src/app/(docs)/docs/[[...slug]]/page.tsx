import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { DocsArticle } from "@/features/docs/docs-article";
import { DocsArticleSkeleton } from "@/features/docs/docs-article-skeleton";
import { DOCS_PARAMS, findDocsPage } from "@/features/docs/model/navigation";

type DocsRouteProps = PageProps<"/docs/[[...slug]]">;

export function generateStaticParams() {
  return DOCS_PARAMS;
}

export async function generateMetadata({ params }: DocsRouteProps): Promise<Metadata> {
  const page = findDocsPage((await params).slug);
  return page ? { title: `${page.title} · Docs`, description: page.description } : { title: "Page not found" };
}

async function DocsContent({ params }: Pick<DocsRouteProps, "params">) {
  const page = findDocsPage((await params).slug);
  if (!page) notFound();
  return <DocsArticle page={page} />;
}

export default function DocsRoute({ params }: DocsRouteProps) {
  return (
    <Suspense fallback={<DocsArticleSkeleton />}>
      <DocsContent params={params} />
    </Suspense>
  );
}
