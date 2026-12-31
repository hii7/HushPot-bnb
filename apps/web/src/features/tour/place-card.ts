export type Box = { left: number; top: number; width: number; height: number };
export type Size = { width: number; height: number };
export type Point = { left: number; top: number };

type Surroundings = { target: Box | null; avoid: Box | null; view: Box; inDialog: boolean };

const GAP = 14;
const MARGIN = 12;
const CORNER = 24;
const HEADER = 64;
const BOTTOM_NAVIGATION = 64;
const TALL = 240;
export const PHONE_WIDTH = 768;

function overlap(first: Box, second: Box | null): number {
  if (!second) return 0;
  const width = Math.min(first.left + first.width, second.left + second.width) - Math.max(first.left, second.left);
  const height = Math.min(first.top + first.height, second.top + second.height) - Math.max(first.top, second.top);
  return Math.max(0, width) * Math.max(0, height);
}

function clamp(value: number, least: number, most: number): number {
  return Math.max(least, Math.min(value, most));
}

function besideTarget(target: Box, card: Size, edge: Box): Point[] {
  const centred = target.left + target.width / 2 - card.width / 2;
  const right = { left: target.left + target.width + GAP, top: target.top };
  const left = { left: target.left - GAP - card.width, top: target.top };
  const below = { left: centred, top: target.top + target.height + GAP };
  const above = { left: centred, top: target.top - GAP - card.height };
  const outside = [
    { left: edge.left + edge.width + GAP, top: target.top },
    { left: edge.left - GAP - card.width, top: target.top },
  ];
  return target.height > TALL ? [right, left, ...outside, below, above] : [below, right, left, ...outside, above];
}

export function placeCard(card: Size, { target, avoid, view, inDialog }: Surroundings): Point {
  const phone = view.width < PHONE_WIDTH;
  const least = { left: view.left + MARGIN, top: view.top + MARGIN + (inDialog ? 0 : HEADER) };
  const most = {
    left: view.left + view.width - card.width - MARGIN,
    top: view.top + view.height - card.height - MARGIN - (phone && !inDialog ? BOTTOM_NAVIGATION : 0),
  };
  const near = { left: view.left + CORNER, top: least.top };
  const far = { left: view.left + view.width - card.width - CORNER, top: view.top + view.height - card.height - CORNER };
  const corners = [far, { left: near.left, top: far.top }, { left: far.left, top: near.top }, near];
  const docks = [
    { left: least.left, top: most.top },
    least,
  ];
  const wishes = phone ? docks : [...(target ? besideTarget(target, card, avoid ?? target) : []), ...corners];
  const choices = wishes.map(({ left, top }) => {
    const point = { left: clamp(left, least.left, most.left), top: clamp(top, least.top, most.top) };
    const box = { ...point, ...card };
    return { point, cost: overlap(box, target) * 100 + (phone ? 0 : overlap(box, avoid)) };
  });
  const best = choices.reduce((winner, choice) => (choice.cost < winner.cost ? choice : winner));
  return best.point;
}
