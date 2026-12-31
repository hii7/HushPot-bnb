"use client";

import { CompassIcon } from "@phosphor-icons/react";
import { motion } from "motion/react";
import { useTourStore } from "@/shared/stores/tour-store";
import { Button } from "@/shared/ui/button";
import { STEPS } from "./steps";

type InvitationProps = { title: string; text: string; children: React.ReactNode };

function Invitation({ title, text, children }: InvitationProps) {
  return (
    <motion.aside
      aria-label={title}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed right-6 bottom-6 z-40 grid w-88 gap-4 rounded-panel bg-paper p-4 shadow-float ring-1 ring-line max-md:inset-x-3 max-md:bottom-[calc(4.75rem+env(safe-area-inset-bottom))] max-md:w-auto"
    >
      <div className="flex gap-3">
        <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-full bg-seal-soft text-seal">
          <CompassIcon size={22} />
        </span>
        <div className="grid gap-0.5">
          <h2 className="text-lg leading-snug tracking-tight">{title}</h2>
          <p className="text-sm text-pretty text-slate">{text}</p>
        </div>
      </div>
      <div className="flex justify-end gap-2 *:max-md:h-11">{children}</div>
    </motion.aside>
  );
}

export function FirstInvitation() {
  const begin = useTourStore((state) => state.begin);
  const leave = useTourStore((state) => state.leave);
  return (
    <Invitation title="New to HushPot?" text="Go from an empty wallet to your first private payment, one step at a time. It uses test money only.">
      <Button size="sm" variant="quiet" onClick={leave}>
        No thanks
      </Button>
      <Button size="sm" onClick={begin}>
        Take the tour
      </Button>
    </Invitation>
  );
}

export function ReturnInvitation() {
  const step = useTourStore((state) => state.step);
  const begin = useTourStore((state) => state.begin);
  const resume = useTourStore((state) => state.resume);
  const leave = useTourStore((state) => state.leave);
  return (
    <Invitation title="Continue the tour?" text={`You stopped at step ${step + 1} of ${STEPS.length}: ${STEPS[step]?.title}.`}>
      <Button size="sm" variant="quiet" onClick={leave} className="mr-auto">
        Not now
      </Button>
      <Button size="sm" variant="secondary" onClick={begin}>
        Start over
      </Button>
      <Button size="sm" onClick={resume}>
        Continue
      </Button>
    </Invitation>
  );
}
