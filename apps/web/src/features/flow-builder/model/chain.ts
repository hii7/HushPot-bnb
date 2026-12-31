import type { Step } from "@hushpot/domain";

export type Point = { x: number; y: number };
export type Size = { width: number; height: number };
export type Arrangement = "lanes" | "column";
export type Side = "top" | "right" | "bottom" | "left";

export const TRIGGER_ID = "trigger";
export const OUTPUT_ID = "output";
export const SLOT_ID = "slot";

export const STEP_SIZE: Size = { width: 272, height: 136 };
export const END_SIZE: Size = { width: 216, height: 136 };

const LANE_GAP = 76;
const ROW_GAP = 24;
const ROW_PITCH = STEP_SIZE.height + ROW_GAP;
const LANES_MINIMUM_WIDTH = 740;

type Frame = { stepLane: Point; trigger: (stepCount: number) => Point; output: (stepCount: number) => Point };

const centredEnd = (STEP_SIZE.width - END_SIZE.width) / 2;
const middleRow = (stepCount: number) => (Math.max(0, stepCount - 1) * ROW_PITCH) / 2;

const FRAMES: Record<Arrangement, Frame> = {
  lanes: {
    trigger: (stepCount) => ({ x: 0, y: middleRow(stepCount) }),
    stepLane: { x: END_SIZE.width + LANE_GAP, y: 0 },
    output: (stepCount) => ({
      x: END_SIZE.width + STEP_SIZE.width + LANE_GAP * 2,
      y: middleRow(stepCount),
    }),
  },
  column: {
    trigger: () => ({ x: centredEnd, y: 0 }),
    stepLane: { x: 0, y: ROW_PITCH },
    output: (stepCount) => ({ x: centredEnd, y: (Math.max(1, stepCount) + 1) * ROW_PITCH }),
  },
};

export function chooseArrangement(width: number): Arrangement {
  return width >= LANES_MINIMUM_WIDTH ? "lanes" : "column";
}

export function chainIds(steps: readonly Pick<Step, "id">[]): string[] {
  const middle = steps.length > 0 ? steps.map((step) => step.id) : [SLOT_ID];
  return [TRIGGER_ID, ...middle, OUTPUT_ID];
}

export function sizeOf(id: string): Size {
  return id === TRIGGER_ID || id === OUTPUT_ID ? END_SIZE : STEP_SIZE;
}

export function arrangeChain(ids: readonly string[], arrangement: Arrangement): Record<string, Point> {
  const { trigger, stepLane, output } = FRAMES[arrangement];
  const middle = ids.slice(1, -1);
  return {
    [TRIGGER_ID]: trigger(middle.length),
    ...Object.fromEntries(middle.map((id, index) => [id, { x: stepLane.x, y: stepLane.y + index * ROW_PITCH }])),
    [OUTPUT_ID]: output(middle.length),
  };
}

export function feederPoint(trigger: Point, arrangement: Arrangement): Point {
  const distance = END_SIZE.height + LANE_GAP;
  return { x: trigger.x - centredEnd, y: trigger.y + (arrangement === "lanes" ? distance : -distance) };
}

function overlaps(a: Point, b: Point): boolean {
  return Math.abs(a.x - b.x) < STEP_SIZE.width && Math.abs(a.y - b.y) < STEP_SIZE.height;
}

export function arrangeExtras(
  ids: readonly string[],
  stepCount: number,
  arrangement: Arrangement,
  moved: Record<string, Point>,
): Record<string, Point> {
  const { stepLane, output } = FRAMES[arrangement];
  const inLanes = arrangement === "lanes";
  const below = inLanes ? stepLane.y + Math.max(1, stepCount) * ROW_PITCH : output(stepCount).y + ROW_PITCH;
  const taken = ids.flatMap((id) => moved[id] ?? []);
  const free = Array.from({ length: ids.length + taken.length * 2 }, (_, spot) => ({
    x: stepLane.x + (inLanes ? spot * (STEP_SIZE.width + ROW_GAP) : 0),
    y: below + ROW_GAP + (inLanes ? 0 : spot * ROW_PITCH),
  })).filter((spot) => !taken.some((point) => overlaps(point, spot)));
  const waiting = ids.filter((id) => !moved[id]);
  return Object.fromEntries(waiting.flatMap((id, index) => (free[index] ? [[id, free[index]]] : [])));
}

export function slotAt(topLeft: Point, arrangement: Arrangement, lastSlot: number): number | null {
  const { stepLane } = FRAMES[arrangement];
  if (Math.abs(topLeft.x - stepLane.x) > STEP_SIZE.width * 0.6) return null;
  const slot = Math.round((topLeft.y - stepLane.y) / ROW_PITCH);
  return Math.min(Math.max(slot, 0), lastSlot);
}

export function landingAt(slot: number, arrangement: Arrangement): Point {
  const { stepLane } = FRAMES[arrangement];
  return { x: stepLane.x, y: stepLane.y + slot * ROW_PITCH - ROW_GAP / 2 };
}

function centreOf(id: string, points: Record<string, Point>): Point {
  const { width, height } = sizeOf(id);
  const { x, y } = points[id] ?? { x: 0, y: 0 };
  return { x: x + width / 2, y: y + height / 2 };
}

export function facingSides(
  sourceId: string,
  targetId: string,
  points: Record<string, Point>,
): { source: Side; target: Side } {
  const source = centreOf(sourceId, points);
  const target = centreOf(targetId, points);
  const across = target.x - source.x;
  const down = target.y - source.y;
  const gapAcross = Math.abs(across) - (sizeOf(sourceId).width + sizeOf(targetId).width) / 2;
  if (gapAcross > 0) return across > 0 ? { source: "right", target: "left" } : { source: "left", target: "right" };
  return down >= 0 ? { source: "bottom", target: "top" } : { source: "top", target: "bottom" };
}

export function boundsOf(points: Record<string, Point>): Point & Size {
  const boxes = Object.entries(points).map(([id, point]) => ({ ...point, ...sizeOf(id) }));
  const x = Math.min(...boxes.map((box) => box.x));
  const y = Math.min(...boxes.map((box) => box.y));
  return {
    x,
    y,
    width: Math.max(...boxes.map((box) => box.x + box.width)) - x,
    height: Math.max(...boxes.map((box) => box.y + box.height)) - y,
  };
}

type Limits = { smallest: number; largest: number; padding: number };

export function frameBounds(bounds: Point & Size, view: Size, { smallest, largest, padding }: Limits) {
  const room = { width: view.width - padding * 2, height: view.height - padding * 2 };
  const fitting = Math.min(room.width / bounds.width, room.height / bounds.height);
  const zoom = Math.min(Math.max(fitting, smallest), largest);
  const spareAcross = Math.max(0, room.width - bounds.width * zoom);
  const spareDown = Math.max(0, room.height - bounds.height * zoom);
  return {
    x: padding + spareAcross / 2 - bounds.x * zoom,
    y: padding + spareDown / 2 - bounds.y * zoom,
    zoom,
  };
}

export function moveItem<Item>(items: readonly Item[], from: number, to: number): Item[] {
  const next = [...items];
  next.splice(to, 0, ...next.splice(from, 1));
  return next;
}
