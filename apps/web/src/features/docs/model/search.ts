export type SearchEntry = {
  href: string;
  group: string;
  title: string;
  description: string;
  headings: string[];
  text: string;
};

export type SearchHit = Pick<SearchEntry, "href" | "group" | "title"> & { excerpt: string };

const EXCERPT_LEAD = 36;
const EXCERPT_LENGTH = 110;
const MAX_HITS = 8;

function scoreFor({ title, headings, description, text }: SearchEntry, term: string): number {
  if (title.toLowerCase().includes(term)) return 8;
  if (headings.some((heading) => heading.toLowerCase().includes(term))) return 4;
  if (description.toLowerCase().includes(term)) return 2;
  return text.toLowerCase().includes(term) ? 1 : 0;
}

function excerptOf({ text, description }: SearchEntry, term: string): string {
  const at = text.toLowerCase().indexOf(term);
  if (at < 0) return description;
  const from = text.lastIndexOf(" ", Math.max(0, at - EXCERPT_LEAD)) + 1;
  return `${from > 0 ? "…" : ""}${text.slice(from, from + EXCERPT_LENGTH).replace(/[\s.,:;]+$/, "")}…`;
}

export function searchDocs(entries: readonly SearchEntry[], query: string): SearchHit[] {
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  const [first] = terms;
  if (!first) return entries.map(({ description, ...entry }) => ({ ...entry, excerpt: description })).slice(0, MAX_HITS);
  return entries
    .map((entry) => ({ entry, scores: terms.map((term) => scoreFor(entry, term)) }))
    .filter(({ scores }) => scores.every((score) => score > 0))
    .toSorted((a, b) => b.scores.reduce((x, y) => x + y) - a.scores.reduce((x, y) => x + y))
    .slice(0, MAX_HITS)
    .map(({ entry }) => ({ href: entry.href, group: entry.group, title: entry.title, excerpt: excerptOf(entry, first) }));
}
