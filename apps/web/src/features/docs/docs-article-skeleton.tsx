import { Skeleton } from "@/shared/ui/skeleton";

export function DocsArticleSkeleton() {
  return (
    <div role="status" className="grid min-h-dvh max-w-[53rem] content-start gap-5 px-5 pt-8 sm:px-8 lg:px-14">
      <span className="sr-only">Loading the page</span>
      <Skeleton className="h-10 w-80 max-w-full" />
      <Skeleton className="h-14" />
      <Skeleton className="h-80" />
    </div>
  );
}
