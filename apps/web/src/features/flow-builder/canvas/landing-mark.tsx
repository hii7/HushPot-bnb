import { ViewportPortal } from "@xyflow/react";
import { landingAt, STEP_SIZE, type Arrangement } from "../model/chain";

export function LandingMark({ slot, arrangement }: { slot: number; arrangement: Arrangement }) {
  const { x, y } = landingAt(slot, arrangement);
  return (
    <ViewportPortal>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 -mt-0.75 h-1.5 rounded-full bg-seal"
        style={{ width: STEP_SIZE.width, translate: `${x}px ${y}px` }}
      />
    </ViewportPortal>
  );
}
