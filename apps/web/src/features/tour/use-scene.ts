import { useEffect, useState, type RefObject } from "react";
import { useTourStore } from "@/shared/stores/tour-store";
import { readGuidance } from "./guidance";
import { openDialog } from "./marks";
import { PHONE_WIDTH, placeCard, type Box, type Point } from "./place-card";
import { PLACES } from "./places";
import { readProgress, stepAfter, type Progress } from "./progress";
import { STEPS, type TourLink } from "./steps";
import { readWorld, type World } from "./world";

export type Scene = {
  host: HTMLElement;
  text: string;
  link: TourLink | undefined;
  detoured: boolean;
  blocked: boolean;
  done: boolean;
  target: HTMLElement | null;
  spot: Box | null;
  card: Point;
};

const PATIENCE_MS = 1500;
const SPOT_PADDING = 6;
const CARD_GUESS = { width: 320, height: 220 };
const HEADER_HEIGHT = 64;

function boxOf(element: HTMLElement | null, padding = 0): Box | null {
  if (!element) return null;
  const { left, top, width, height } = element.getBoundingClientRect();
  return { left: left - padding, top: top - padding, width: width + padding * 2, height: height + padding * 2 };
}

function visibleArea(): Box {
  const { offsetLeft, offsetTop, width, height } = window.visualViewport ?? {
    offsetLeft: 0,
    offsetTop: 0,
    width: window.innerWidth,
    height: window.innerHeight,
  };
  return { left: offsetLeft, top: offsetTop, width, height };
}

function bringIntoView(target: HTMLElement, cardHeight: number): void {
  const { top, bottom } = target.getBoundingClientRect();
  const reserved = window.innerWidth < PHONE_WIDTH ? cardHeight + HEADER_HEIGHT : 0;
  const hidden = bottom > window.innerHeight - reserved || (top < HEADER_HEIGHT && !target.closest("header"));
  if (hidden) target.scrollIntoView({ block: "center" });
}

function rememberPlace({ path }: World, step: number): void {
  const { flowPath, receiptPath, remember } = useTourStore.getState();
  const place = STEPS[step]?.place;
  if (place === "flow" && path !== flowPath && PLACES.flow.matches(path)) remember({ flowPath: path });
  if (place === "receipt" && path !== receiptPath && PLACES.receipt.matches(path)) remember({ receiptPath: path });
}

export function useScene(card: RefObject<HTMLElement | null>): Scene | null {
  const [scene, setScene] = useState<Scene | null>(null);

  useEffect(() => {
    let frame = 0;
    let before: Progress = [];
    let shownStep = -1;
    let shownTarget: HTMLElement | null = null;
    let troubledSince: number | null = null;

    function look(now: number) {
      frame = requestAnimationFrame(look);
      const { step: current, goTo } = useTourStore.getState();
      const world = readWorld();
      const progress = readProgress(world);
      const next = current === 0 && progress[0] ? 1 : stepAfter(current, before, progress);
      before = progress;
      if (next !== current) return goTo(next);

      const step = STEPS[current];
      if (!step) return useTourStore.getState().finish();
      if (current !== shownStep) troubledSince = null;
      rememberPlace(world, current);

      const patient = troubledSince !== null && now - troubledSince > PATIENCE_MS;
      const { text, link, target, detoured, blocked, troubled } = readGuidance(step, world, patient);
      troubledSince = troubled ? (troubledSince ?? now) : null;

      const dialog = openDialog();
      const size = { width: card.current?.offsetWidth ?? CARD_GUESS.width, height: card.current?.offsetHeight ?? CARD_GUESS.height };
      if (target && (target !== shownTarget || current !== shownStep)) bringIntoView(target, size.height);
      shownStep = current;
      shownTarget = target;

      const spot = boxOf(target, SPOT_PADDING);
      const seen: Scene = {
        host: dialog ?? document.body,
        text,
        link,
        detoured,
        blocked,
        done: !detoured && !step.reading && progress[current] === true,
        target,
        spot,
        card: placeCard(size, {
          target: spot,
          avoid: boxOf(step.avoid?.() ?? dialog),
          view: visibleArea(),
          inDialog: dialog !== null,
        }),
      };
      setScene((last) => (last && isSame(last, seen) ? last : seen));
    }

    frame = requestAnimationFrame(look);
    return () => cancelAnimationFrame(frame);
  }, [card]);

  return scene;
}

function isSame(first: Scene, second: Scene): boolean {
  return (
    first.host === second.host &&
    first.target === second.target &&
    first.text === second.text &&
    first.link?.href === second.link?.href &&
    first.detoured === second.detoured &&
    first.blocked === second.blocked &&
    first.done === second.done &&
    JSON.stringify([first.spot, first.card]) === JSON.stringify([second.spot, second.card])
  );
}
