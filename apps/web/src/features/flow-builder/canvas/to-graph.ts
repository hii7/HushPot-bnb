import type { Step } from "@hushpot/domain";
import { STEP_BRANDS } from "@/shared/brand/brands";
import { chainIds, facingSides, OUTPUT_ID, sizeOf, SLOT_ID, TRIGGER_ID, type Point } from "../model/chain";
import { stepTitle } from "../model/step-catalog";
import { EXTRAS, isExtraId, type ExtraId } from "../nodes/extras";
import type { ChainNode } from "./canvas-nodes";
import type { ChainEdge } from "./chain-edge";
import type { FeedEdge } from "./feed-edge";

type GraphInput = {
  steps: readonly Step[];
  points: Record<string, Point>;
  selection: string | null;
  heldId: string | null;
  locked: boolean;
  extras: readonly ExtraId[];
};

type Placement = { chainIndex: number };

function contentFor(id: string, placement: Placement, steps: readonly Step[]) {
  if (id === TRIGGER_ID) return { type: "trigger", data: placement, ariaLabel: "Agent trigger" } as const;
  if (isExtraId(id)) return { type: "extra", data: { ...placement, extra: id }, ariaLabel: EXTRAS[id].title } as const;
  if (id === OUTPUT_ID) return { type: "server", data: placement, ariaLabel: "MCP server" } as const;
  const step = steps[placement.chainIndex - 1];
  if (!step) return { type: "slot", data: placement, ariaLabel: "Empty step" } as const;
  const ariaLabel = `Step ${placement.chainIndex}, ${stepTitle(step)}`;
  return { type: "step", data: { ...placement, step }, ariaLabel } as const;
}

function accentFor(step: Step | undefined, id: string): string {
  if (id === OUTPUT_ID) return "var(--color-seal)";
  return step ? STEP_BRANDS[step.kind].accent : "var(--color-field)";
}

const FIXED = { selectable: false, focusable: false, deletable: false } as const;

function feedEdge(id: ExtraId, points: Record<string, Point>): FeedEdge[] {
  const { feeds, accent } = EXTRAS[id];
  if (!feeds) return [];
  const sides = facingSides(id, TRIGGER_ID, points);
  return [
    {
      id: `${id}-${TRIGGER_ID}`,
      type: "feed",
      source: id,
      target: TRIGGER_ID,
      sourceHandle: sides.source,
      targetHandle: sides.target,
      data: { label: feeds, accent },
      ...FIXED,
    },
  ];
}

export function toGraph({ steps, points, selection, heldId, locked, extras }: GraphInput) {
  const ids = chainIds(steps);
  const links = ids.slice(1).map((target, index) => {
    const source = ids[index] ?? TRIGGER_ID;
    return { source, target, sides: facingSides(source, target, points) };
  });

  const chainEdges = links.map(({ source, target, sides }, index): ChainEdge => ({
    id: `${source}-${target}`,
    type: "chain",
    source,
    target,
    sourceHandle: sides.source,
    targetHandle: sides.target,
    data: { targetIndex: index + 1, accent: accentFor(steps[index], target) },
    ...FIXED,
  }));

  const nodes = [...ids, ...extras].map((id, chainIndex): ChainNode => {
    const size = sizeOf(id);
    const interactive = !locked && id !== SLOT_ID;
    return {
      id,
      ...contentFor(id, { chainIndex }, steps),
      ...size,
      measured: size,
      position: points[id] ?? { x: 0, y: 0 },
      zIndex: id === heldId ? 1 : 0,
      selected: id === selection,
      draggable: interactive,
      selectable: interactive,
      focusable: interactive,
      deletable: interactive && id !== TRIGGER_ID && id !== OUTPUT_ID,
    };
  });

  return { nodes, edges: [...extras.flatMap((id) => feedEdge(id, points)), ...chainEdges] };
}
