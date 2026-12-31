import { STEPS } from "./steps";
import type { World } from "./world";

export type Progress = readonly (boolean | undefined)[];

export function readProgress(world: World): Progress {
  return STEPS.map(({ done }) => done?.(world));
}

function canPass(index: number, progress: Progress): boolean {
  const { done, optional } = STEPS[index] ?? {};
  return !done || Boolean(optional) || progress[index] === true;
}

export function stepAfter(current: number, before: Progress, now: Progress): number {
  const finished = STEPS.findLastIndex(
    (_, index) =>
      index >= current &&
      before[index] === false &&
      now[index] === true &&
      STEPS.slice(current, index).every((_, offset) => canPass(current + offset, now)),
  );
  return finished < 0 ? current : finished + 1;
}
