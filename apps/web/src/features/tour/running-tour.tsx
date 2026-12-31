"use client";

import { useEffect, useRef, type RefObject } from "react";
import { useTourStore } from "@/shared/stores/tour-store";
import { Layer } from "./layer";
import { openDialog } from "./marks";
import { Spotlight } from "./spotlight";
import { STEPS } from "./steps";
import { TourCard } from "./tour-card";
import { useScene } from "./use-scene";

function isBusyElsewhere(card: HTMLElement | null): boolean {
  const focused = document.activeElement;
  if (card?.contains(focused)) return false;
  const menu = focused?.closest('[data-tour="issues"]')?.querySelector('[aria-expanded="true"]');
  return openDialog() !== null || Boolean(menu);
}

function useEscape(card: RefObject<HTMLElement | null>, leave: () => void) {
  useEffect(() => {
    function press(event: KeyboardEvent) {
      if (event.key !== "Escape" || isBusyElsewhere(card.current)) return;
      event.preventDefault();
      event.stopPropagation();
      leave();
    }
    window.addEventListener("keydown", press, { capture: true });
    return () => window.removeEventListener("keydown", press, { capture: true });
  }, [card, leave]);
}

export function RunningTour() {
  const card = useRef<HTMLElement>(null);
  const index = useTourStore((state) => state.step);
  const reached = useTourStore((state) => state.reached);
  const goTo = useTourStore((state) => state.goTo);
  const leave = useTourStore((state) => state.leave);
  const finish = useTourStore((state) => state.finish);
  const scene = useScene(card);
  const step = STEPS[index];
  useEscape(card, leave);

  if (!scene || !step) return null;

  const inDialog = scene.host !== document.body;
  const isReading = !step.done || Boolean(step.reading);
  const canGoOn = reached > index || scene.done || (isReading && !scene.blocked);

  function move(next: number) {
    card.current?.focus({ preventScroll: true });
    if (next < STEPS.length) goTo(next);
    else finish();
  }

  return (
    <Layer host={scene.host}>
      {scene.spot && <Spotlight key={`${index} ${scene.detoured}`} box={scene.spot} inDialog={inDialog} />}
      <TourCard
        ref={card}
        step={step}
        index={index}
        scene={scene}
        canGoOn={canGoOn}
        onBack={() => move(index - 1)}
        onNext={() => move(index + 1)}
        onLeave={leave}
      />
    </Layer>
  );
}
