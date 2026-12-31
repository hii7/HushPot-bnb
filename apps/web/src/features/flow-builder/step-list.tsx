"use client";

import { MAX_STEPS } from "@hushpot/domain";
import { CaretRightIcon, PlusIcon, SlidersHorizontalIcon } from "@phosphor-icons/react";
import { motion } from "motion/react";
import { useEffect, type ReactNode } from "react";
import { STEP_BRANDS } from "@/shared/brand/brands";
import { TokenLogo } from "@/shared/brand/token-logo";
import { Button } from "@/shared/ui/button";
import { useBuilderStore } from "./builder-store";
import { EARN_ID } from "./model/chain";
import { EarnCard } from "./nodes/earn-card";
import { WalletEmblem } from "./nodes/emblems";
import { EmptySlot } from "./nodes/empty-slot";
import { OutputCard, TriggerCard } from "./nodes/end-cards";
import { StepCard } from "./nodes/step-card";
import { DraftSwitch } from "./panels/draft-switch";

const NEUTRAL = "var(--color-field)";
const SEALED = "var(--color-seal)";

function CardButton({ action, onClick, disabled, children }: { action: string; onClick: () => void; disabled: boolean; children: ReactNode }) {
  return (
    <button type="button" onClick={onClick} disabled={disabled} className="block h-34 w-full rounded-panel">
      <span className="sr-only">{action}: </span>
      {children}
    </button>
  );
}

function Connector({ accent }: { accent: string }) {
  return (
    <span aria-hidden="true" className="mx-auto block h-6.5 w-px" style={{ backgroundColor: accent }} />
  );
}

export function StepList() {
  const steps = useBuilderStore((state) => state.draft.steps);
  const agent = useBuilderStore((state) => state.draft.agent);
  const published = useBuilderStore((state) => state.published !== null);
  const earnPlaced = useBuilderStore((state) => state.earnPlaced);
  const inspect = useBuilderStore((state) => state.inspect);
  const openPalette = () => inspect(null, "palette");

  useEffect(() => {
    if (published) window.scrollTo({ top: 0 });
  }, [published]);

  return (
    <div className="mx-auto grid max-w-xl gap-5 px-5 py-5">
      <Button
        variant="secondary"
        icon={<SlidersHorizontalIcon size={16} />}
        className="justify-between!"
        disabled={published}
        onClick={() => inspect(null)}
      >
        <span className="flex-1 text-left">Wallets, pot and timing</span>
        <WalletEmblem address={agent} size={24} />
        <TokenLogo token="cUSDC" size={22} />
        <CaretRightIcon size={14} />
      </Button>
      <ol>
        <li>
          <CardButton action="Edit agent wallet" disabled={published} onClick={() => inspect(null)}>
            <TriggerCard selected={false} />
          </CardButton>
        </li>
        {steps.length === 0 && (
          <li>
            <Connector accent={NEUTRAL} />
            <EmptySlot onAdd={openPalette} />
          </li>
        )}
        {steps.map((step, index) => (
          <motion.li key={step.id} layout="position">
            <Connector accent={published ? SEALED : STEP_BRANDS[step.kind].accent} />
            <CardButton
              action={`Edit step ${index + 1}`}
              disabled={published}
              onClick={() => inspect(step.id)}
            >
              <StepCard step={step} chainIndex={index + 1} selected={false} />
            </CardButton>
          </motion.li>
        ))}
        {!published && steps.length > 0 && steps.length < MAX_STEPS && (
          <li>
            <Connector accent={NEUTRAL} />
            <Button variant="secondary" className="w-full" icon={<PlusIcon size={16} />} onClick={openPalette}>
              Add a step
            </Button>
          </li>
        )}
        <li>
          <Connector accent={SEALED} />
          <div className="h-34">
            <OutputCard chainIndex={Math.max(steps.length, 1) + 1} selected={false} />
          </div>
        </li>
      </ol>
      {earnPlaced && (
        <CardButton action="Open Private Earn" disabled={published} onClick={() => inspect(EARN_ID)}>
          <EarnCard selected={false} />
        </CardButton>
      )}
      <DraftSwitch />
    </div>
  );
}
