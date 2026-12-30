import { useBuilderStore } from "../builder-store";

export type Progress = "idle" | "active" | "passed";

export function useProgress(chainIndex: number): Progress {
  return useBuilderStore(({ preview, published, sealed }) => {
    const reached = preview?.reached ?? (published ? sealed : null);
    if (reached === null || chainIndex > reached) return "idle";
    return chainIndex === reached ? "active" : "passed";
  });
}
