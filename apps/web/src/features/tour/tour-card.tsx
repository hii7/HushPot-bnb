import { CheckCircleIcon } from "@phosphor-icons/react";
import { motion } from "motion/react";
import type { Ref } from "react";
import { swift } from "@/shared/motion/transitions";
import { Button, ButtonLink } from "@/shared/ui/button";
import { STEPS, type TourStep } from "./steps";
import type { Scene } from "./use-scene";

export const CARD_ID = "tour-card";

type TourCardProps = {
  ref: Ref<HTMLElement>;
  step: TourStep;
  index: number;
  scene: Scene;
  canGoOn: boolean;
  onBack: () => void;
  onNext: () => void;
  onLeave: () => void;
};

const FOCUSABLE = "button, a, input";
const TOUCH = "max-md:h-11";

function focusTarget(target: HTMLElement): void {
  const control = target.matches(FOCUSABLE) ? target : target.querySelector<HTMLElement>(FOCUSABLE);
  control?.focus();
}

export function TourCard({ ref, step, index, scene, canGoOn, onBack, onNext, onLeave }: TourCardProps) {
  const { text, link, target, detoured, done, card } = scene;
  const last = index === STEPS.length - 1;
  const waiting = !canGoOn && !link;

  return (
    <section
      ref={ref}
      id={CARD_ID}
      tabIndex={-1}
      aria-label="Guided tour"
      style={card}
      className="pointer-events-auto fixed w-[min(20rem,calc(100vw-1.5rem))] overflow-hidden rounded-panel bg-paper text-ink shadow-float ring-1 ring-line max-md:w-[calc(100vw-1.5rem)]"
    >
      <div aria-hidden="true" className="h-1 bg-mist">
        <div
          className="h-full rounded-r-full bg-seal transition-[width] duration-300 ease-settle"
          style={{ width: `${((index + 1) / STEPS.length) * 100}%` }}
        />
      </div>
      <div className="grid gap-3 p-4">
        <div className="flex items-center justify-between">
          <p className="text-xs text-slate">
            Step {index + 1} of {STEPS.length}
          </p>
          {!last && (
            <button
              type="button"
              onClick={onLeave}
              className="-my-2 -mr-2 h-9 rounded-control px-2 text-xs text-slate transition-colors hover:bg-mist hover:text-ink max-md:h-11"
            >
              Skip tour
            </button>
          )}
        </div>
        <motion.div
          key={`${index} ${detoured}`}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={swift}
          aria-live="polite"
          className="grid gap-1"
        >
          <h2 className="text-lg leading-snug tracking-tight">{step.title}</h2>
          <p className="text-sm text-pretty text-slate">{text}</p>
          {done && (
            <p className="flex items-center gap-1.5 pt-1 text-sm text-ok">
              <CheckCircleIcon size={18} weight="fill" aria-hidden="true" />
              Already done
            </p>
          )}
        </motion.div>
        <div className="flex min-h-9 items-center justify-end gap-2">
          {index > 1 && (
            <Button size="sm" variant="quiet" onClick={onBack} className={`mr-auto -ml-3 ${TOUCH}`}>
              Back
            </Button>
          )}
          {target && (
            <button
              type="button"
              onClick={() => focusTarget(target)}
              className="peer sr-only rounded-control text-xs text-seal focus-visible:not-sr-only focus-visible:px-2 focus-visible:py-1 focus-visible:whitespace-nowrap"
            >
              Go to the highlighted part
            </button>
          )}
          {waiting && <p className="text-xs text-faint peer-focus-visible:hidden">Continues when this is done</p>}
          {link && (
            <ButtonLink
              href={link.href}
              size="sm"
              variant={canGoOn ? "secondary" : "primary"}
              onClick={last ? onNext : undefined}
              className={TOUCH}
            >
              {link.label}
            </ButtonLink>
          )}
          {canGoOn && (
            <Button size="sm" onClick={onNext} className={TOUCH}>
              {last ? "Finish" : "Next"}
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
