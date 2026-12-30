import clsx from "clsx";
import { Skeleton } from "@/shared/ui/skeleton";
import { NavyPanel } from "../ui/navy-panel";
import { SURFACE } from "../ui/panel";

const ROWS = ["first", "second"];

export function FlowListSkeleton() {
  return (
    <div role="status" className="grid gap-5">
      <span className="sr-only">Loading your flows</span>
      <div className={clsx(SURFACE, "grid gap-6 p-5 lg:grid-cols-3")}>
        <Skeleton className="h-12" />
        <Skeleton className="h-12" />
        <Skeleton className="h-12" />
      </div>
      <NavyPanel className="h-[32.8125rem] rounded-panel lg:h-90" />
      <div className={clsx(SURFACE, "grid gap-6 p-7")}>
        <Skeleton className="h-7 w-32" />
        {ROWS.map((row) => (
          <Skeleton key={row} className="h-14" />
        ))}
      </div>
    </div>
  );
}
