export type Heading = { id: string; text: string };

export function headingId(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\p{Letter}\p{Number}\s-]/gu, "")
    .trim()
    .replace(/\s+/g, "-");
}

export function readHeadings(markdown: string): Heading[] {
  const outsideCode = markdown.replace(/^```[\s\S]*?^```/gm, "");
  return [...outsideCode.matchAll(/^## (.+)$/gm)].map(([, text = ""]) => ({ id: headingId(text), text }));
}
