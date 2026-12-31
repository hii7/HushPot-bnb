import "server-only";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { readHeadings } from "./headings";
import { DOCS_GROUPS, docsHref, type DocsPage } from "./navigation";
import type { SearchEntry } from "./search";

const CONTENT = join(process.cwd(), "content", "docs");

export function readDocs({ file }: DocsPage): string {
  return readFileSync(join(CONTENT, `${file}.md`), "utf8").trim();
}

export function asMarkdownFile(page: DocsPage): string {
  return `# ${page.title}\n\n${page.description}\n\n${readDocs(page)}\n`;
}

function plainText(markdown: string): string {
  return markdown
    .replace(/^```\w*$/gm, "")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/^[|\s:-]+$/gm, "")
    .replace(/[*`>#|]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function buildSearchIndex(): SearchEntry[] {
  return DOCS_GROUPS.flatMap(({ title: group, pages }) =>
    pages.map((page) => {
      const markdown = readDocs(page);
      return {
        href: docsHref(page),
        group,
        title: page.title,
        description: page.description,
        headings: readHeadings(markdown).map(({ text }) => text),
        text: plainText(markdown),
      };
    }),
  );
}
