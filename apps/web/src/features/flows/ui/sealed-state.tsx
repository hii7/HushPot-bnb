import type { SealedFlow } from "@hushpot/domain";
import { ButtonLink } from "@/shared/ui/button";
import { OpenStrategies } from "@/shared/wallet/open-strategies";
import { MissingState } from "./missing-state";

export function SealedState({ flow }: { flow: SealedFlow }) {
  if (flow.canOpen) {
    return (
      <MissingState
        title="This strategy is sealed"
        description="Its wallets, steps and rules are encrypted. Sign once to open them in this browser. No money moves."
        action={<OpenStrategies flowIds={[flow.id]} />}
      />
    );
  }
  return (
    <MissingState
      title="This strategy is private"
      description="Only its owner can open it here, and their accountant after the first run. If it is yours, switch to the wallet that published it."
      action={
        <ButtonLink href="/flows" variant="secondary">
          See your flows
        </ButtonLink>
      }
    />
  );
}
