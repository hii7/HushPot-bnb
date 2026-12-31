import { ButtonLink } from "@/shared/ui/button";

export default function DocsNotFound() {
  return (
    <main className="grid content-start justify-items-start gap-4 px-5 pt-16 pb-24 sm:px-8 lg:px-14">
      <h1 className="text-headline">This page does not exist</h1>
      <p className="max-w-prose text-slate">The link may be old. Search the docs, or start from the first page.</p>
      <ButtonLink href="/docs" variant="secondary">
        Go to the docs
      </ButtonLink>
    </main>
  );
}
