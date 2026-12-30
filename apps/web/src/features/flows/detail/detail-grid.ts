export const DETAIL_GRID =
  "grid gap-5 lg:grid-cols-[minmax(0,1fr)_23rem] lg:grid-rows-[auto_1fr] lg:items-start";

export const DETAIL_AREAS = {
  pot: "min-w-0 lg:col-start-2 lg:row-start-1",
  main: "grid min-w-0 gap-5 lg:col-start-1 lg:row-span-2 lg:row-start-1",
  side: "grid min-w-0 gap-5 lg:col-start-2 lg:row-start-2",
} as const;
