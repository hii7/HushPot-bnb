"use client";

import {
  Background,
  BackgroundVariant,
  ReactFlow,
  ReactFlowProvider,
  useReactFlow,
  type NodeChangeset,
} from "@xyflow/react";
import "@xyflow/react/base.css";
import { useReducedMotion } from "motion/react";
import { useEffect, useEffectEvent, useState, type DragEvent, type KeyboardEvent } from "react";
import { useBuilderStore } from "../builder-store";
import {
  arrangeChain,
  arrangeExtras,
  boundsOf,
  chainIds,
  chooseArrangement,
  feederPoint,
  frameBounds,
  slotAt,
  STEP_SIZE,
  TRIGGER_ID,
  type Point,
  type Size,
} from "../model/chain";
import { isStepKind } from "../model/step-catalog";
import { EXTRAS, isExtraId } from "../nodes/extras";
import { EXTRA_DRAG_TYPE } from "../panels/extra-tile";
import { STEP_DRAG_TYPE } from "../panels/step-tile";
import { CanvasControls } from "./canvas-controls";
import { nodeTypes, type ChainNode } from "./canvas-nodes";
import "./canvas.css";
import { ChainEdgeLine } from "./chain-edge";
import { FeedEdgeLine } from "./feed-edge";
import { LandingMark } from "./landing-mark";
import { toGraph } from "./to-graph";
import { useElementSize } from "./use-element-size";
import { useGlide } from "./use-glide";

const edgeTypes = { chain: ChainEdgeLine, feed: FeedEdgeLine };
const MINIMUM_ZOOM = 0.4;
const READABLE_ZOOM = 0.8;
const FIT_PADDING = 20;
const CONTROLS_HEIGHT = 56;
const FIT_MS = 500;
const REMOVAL_KEYS: ReadonlySet<string> = new Set(["Backspace", "Delete"]);

function ChainCanvas({ size }: { size: Size }) {
  const { steps } = useBuilderStore((state) => state.draft);
  const selection = useBuilderStore((state) => state.selection);
  const moved = useBuilderStore((state) => state.moved);
  const extras = useBuilderStore((state) => state.extras);
  const locked = useBuilderStore((state) => state.published !== null);
  const showsWholeFlow = useBuilderStore((state) => state.published !== null || state.preview !== null);
  const { addStep, alignNode, placeExtra, placeNode, removeExtra, removeStep, reorderStep, select } = useBuilderStore.getState();
  const { screenToFlowPosition, setViewport } = useReactFlow();
  const reduced = useReducedMotion();
  const [heldId, setHeldId] = useState<string | null>(null);
  const [landing, setLanding] = useState<number | null>(null);

  const arrangement = chooseArrangement(size.width);
  const chain = { ...arrangeChain(chainIds(steps), arrangement), ...moved };
  const [feeders, others] = [extras.filter((id) => EXTRAS[id].feeds), extras.filter((id) => !EXTRAS[id].feeds)];
  const targets = {
    ...arrangeExtras(others, steps.length, arrangement, moved),
    ...Object.fromEntries(feeders.map((id) => [id, feederPoint(chain[TRIGGER_ID] ?? { x: 0, y: 0 }, arrangement)])),
    ...chain,
  };
  const openView = { ...size, height: size.height - CONTROLS_HEIGHT };
  const { points, place } = useGlide(targets, heldId);

  function fit(duration: number, smallest: number) {
    const viewport = frameBounds(boundsOf(targets), openView, { smallest, largest: 1, padding: FIT_PADDING });
    void setViewport(viewport, { duration: reduced ? 0 : duration });
  }

  const refit = useEffectEvent(fit);
  useEffect(() => refit(FIT_MS, showsWholeFlow ? MINIMUM_ZOOM : READABLE_ZOOM), [steps.length, extras.length, size, showsWholeFlow]);

  function dropNode(id: string, position: { x: number; y: number }) {
    const isStep = steps.some((step) => step.id === id);
    const slot = isStep ? slotAt(position, arrangement, steps.length - 1) : null;
    if (slot === null) placeNode(id, position);
    else alignNode(id);
  }

  function dragNode(id: string, position: { x: number; y: number }) {
    const current = steps.findIndex((step) => step.id === id);
    const slot = current < 0 ? null : slotAt(position, arrangement, steps.length - 1);
    if (slot !== null && slot !== current) reorderStep(id, slot);
  }

  function applyChanges(changes: NodeChangeset<ChainNode>) {
    for (const { id, position, dragging } of changes.getByType("position")) {
      if (position) place(id, position);
      const settled = position ?? points[id];
      if (dragging && position) {
        setHeldId(id);
        dragNode(id, position);
      } else if (settled && id === heldId) {
        setHeldId(null);
        dropNode(id, settled);
      } else if (settled) {
        placeNode(id, settled);
      }
    }
    const selections = changes.getByType("select");
    if (selections.length > 0) select(selections.find((change) => change.selected)?.id ?? null);
  }

  function removeWithKeyboard(event: KeyboardEvent) {
    if (locked || !REMOVAL_KEYS.has(event.key) || !(event.target instanceof HTMLElement)) return;
    const id = event.target.classList.contains("react-flow__node") ? event.target.dataset.id : undefined;
    if (!id || (!isExtraId(id) && !steps.some((step) => step.id === id))) return;
    event.preventDefault();
    if (isExtraId(id)) removeExtra(id);
    else removeStep(id);
  }

  function cornerUnder(event: DragEvent): Point {
    const pointer = screenToFlowPosition({ x: event.clientX, y: event.clientY });
    return { x: pointer.x - STEP_SIZE.width / 2, y: pointer.y - STEP_SIZE.height / 2 };
  }

  function slotUnder(event: DragEvent): number {
    return slotAt(cornerUnder(event), arrangement, steps.length) ?? steps.length;
  }

  function carryOver(event: DragEvent) {
    const { types } = event.dataTransfer;
    const isStep = types.includes(STEP_DRAG_TYPE);
    if (!isStep && !types.includes(EXTRA_DRAG_TYPE)) return;
    event.preventDefault();
    event.dataTransfer.dropEffect = "copy";
    if (isStep) setLanding(slotUnder(event));
  }

  function carryAway(event: DragEvent) {
    if (!(event.relatedTarget instanceof Node && event.currentTarget.contains(event.relatedTarget))) setLanding(null);
  }

  function dropFromTray(event: DragEvent) {
    setLanding(null);
    const extra = event.dataTransfer.getData(EXTRA_DRAG_TYPE);
    if (isExtraId(extra)) {
      event.preventDefault();
      const corner = cornerUnder(event);
      return placeExtra(extra, slotAt(corner, arrangement, steps.length) === null ? corner : undefined);
    }
    const kind = event.dataTransfer.getData(STEP_DRAG_TYPE);
    if (!isStepKind(kind)) return;
    event.preventDefault();
    addStep(kind, slotUnder(event));
  }

  return (
    <ReactFlow
      {...toGraph({ steps, points, selection, heldId, locked, extras })}
      nodeTypes={nodeTypes}
      edgeTypes={edgeTypes}
      onNodesChange={applyChanges}
      onInit={() => fit(0, READABLE_ZOOM)}
      onDragOver={carryOver}
      onDragLeave={carryAway}
      onDrop={dropFromTray}
      nodesConnectable={false}
      elevateNodesOnSelect={false}
      onKeyDown={removeWithKeyboard}
      deleteKeyCode={null}
      multiSelectionKeyCode={null}
      selectionKeyCode={null}
      panOnScroll
      minZoom={MINIMUM_ZOOM}
      maxZoom={1.6}
      nodeDragThreshold={4}
      attributionPosition="bottom-left"
      aria-label="Flow canvas"
    >
      <Background variant={BackgroundVariant.Dots} gap={22} size={1.5} color="var(--color-dot)" />
      {landing !== null && <LandingMark slot={landing} arrangement={arrangement} />}
      <CanvasControls onFit={() => fit(FIT_MS, MINIMUM_ZOOM)} />
    </ReactFlow>
  );
}

export function FlowCanvas() {
  const [frame, size] = useElementSize();
  return (
    <div ref={frame} className="flow-canvas size-full">
      {size && (
        <ReactFlowProvider>
          <ChainCanvas size={size} />
        </ReactFlowProvider>
      )}
    </div>
  );
}

