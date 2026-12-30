import { Skeleton } from "@/shared/ui/skeleton";

const LINES = ["first", "second", "third", "fourth"];

export function ReceiptSkeleton() {
  return (
    <div role="status">
      <span className="sr-only">Loading this receipt</span>
      <Skeleton className="mt-8 h-5 w-36 bg-line!" />
      <Skeleton className="mt-6 mb-7 h-14 w-full max-w-md bg-line!" />
      <div className="bg-seal-soft px-3 py-8 max-sm:-mx-5 sm:rounded-panel sm:px-8 sm:py-12">
        <div className="mx-auto mt-32 grid max-w-[54rem] gap-6 rounded-panel bg-paper p-5 sm:mt-28 sm:p-10">
          <Skeleton className="h-8 w-36" />
          <Skeleton className="h-10 w-full max-w-xs" />
          {LINES.map((line) => (
            <Skeleton key={line} className="h-14" />
          ))}
        </div>
      </div>
    </div>
  );
}
