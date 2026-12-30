import clsx from "clsx";
import { Skeleton } from "@/shared/ui/skeleton";
import { NavyPanel } from "../ui/navy-panel";
import { SURFACE } from "../ui/panel";
import { DETAIL_AREAS, DETAIL_GRID } from "./detail-grid";

export function FlowDetailSkeleton() {
  return (
    <div role="status">
      <span className="sr-only">Loading this flow</span>
      <div className="grid gap-4 pt-20 pb-8">
        <Skeleton className="size-13 rounded-full! bg-line!" />
        <Skeleton className="h-14 w-full max-w-md bg-line!" />
        <Skeleton className="h-6 w-full max-w-lg bg-line!" />
      </div>
      <div className={DETAIL_GRID}>
        <div className={DETAIL_AREAS.pot}>
          <NavyPanel
            className="h-100 rounded-panel"
          />
        </div>
        <div className={clsx(DETAIL_AREAS.main, SURFACE, "grid content-start gap-5 p-7")}>
          <Skeleton className="h-7 w-28" />
          <Skeleton className="h-28" />
          <Skeleton className="h-28" />
          <Skeleton className="h-28" />
        </div>
      </div>
    </div>
  );
}
