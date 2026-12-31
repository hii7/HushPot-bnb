import type { Flow } from "@hushpot/domain";
import { SegmentedControl } from "@/shared/ui/segmented-control";
import { RevealToggle } from "../ui/reveal-toggle";
import { ViewerFace } from "./viewer-face";
import { findViewer, RECEIPT_VIEWERS, type ReceiptViewer } from "./viewers";

type ViewerSwitchProps = {
  flow: Flow;
  viewer: ReceiptViewer;
  revealed: boolean;
  opening: boolean;
  canOpen: boolean;
  onViewer: (viewer: ReceiptViewer) => void;
  onReveal: (revealed: boolean) => void;
};

export function ViewerSwitch({ flow, viewer, revealed, opening, canOpen, onViewer, onReveal }: ViewerSwitchProps) {
  const copy = findViewer(viewer);
  return (
    <div className="mx-auto grid w-full max-w-[52rem] gap-5">
      <div data-tour="viewer" className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <p aria-hidden="true" className="text-xl">
          Viewing as
        </p>
        <SegmentedControl
          label="Viewing as"
          options={RECEIPT_VIEWERS}
          value={viewer}
          onChange={onViewer}
          className="max-sm:w-full max-sm:[&_label]:px-2"
        />
      </div>
      <div data-tour="reveal-amounts" className="flex min-h-11 flex-wrap items-center gap-x-4 gap-y-3 sm:flex-nowrap">
        <ViewerFace viewer={viewer} flow={flow} />
        <p aria-live="polite" className="min-h-16 min-w-0 flex-1 content-center text-sm text-white/90 sm:min-h-0">
          {copy?.explanation}
        </p>
        {canOpen && copy?.opensAmounts && (
          <RevealToggle
            subject="amounts"
            revealed={revealed}
            opening={opening}
            onChange={onReveal}
            onNavy
            className="max-sm:w-full"
          />
        )}
      </div>
    </div>
  );
}
