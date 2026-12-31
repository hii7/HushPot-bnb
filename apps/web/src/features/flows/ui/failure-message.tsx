import type { FailureCopy } from "@/shared/copy/failures";

export function FailureMessage({ failure }: { failure: FailureCopy | null }) {
  return (
    <div role="alert">
      {failure && (
        <div
          ref={(element) => element?.scrollIntoView({ block: "nearest" })}
          className="grid scroll-mb-6 gap-1 rounded-control bg-stop-soft px-4 py-3 text-sm"
        >
          <p className="text-stop">{failure.title}</p>
          <p className="text-ink">{failure.nextStep}</p>
        </div>
      )}
    </div>
  );
}
