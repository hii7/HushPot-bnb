import { DOCS_PARAMS, findDocsPage } from "@/features/docs/model/navigation";
import { asMarkdownFile } from "@/features/docs/model/source";

export function generateStaticParams() {
  return DOCS_PARAMS;
}

export async function GET(_request: Request, { params }: RouteContext<"/docs/raw/[[...slug]]">) {
  const page = findDocsPage((await params).slug);
  if (!page) return new Response("Not found", { status: 404 });
  return new Response(asMarkdownFile(page), { headers: { "content-type": "text/markdown; charset=utf-8" } });
}
