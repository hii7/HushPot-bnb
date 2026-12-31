"use client";

import type { Step } from "@hushpot/domain";
import { Handle, Position, type Node, type NodeProps } from "@xyflow/react";
import { motion } from "motion/react";
import { Fragment, type ReactNode } from "react";
import type { Side } from "../model/chain";
import { EmptySlot } from "../nodes/empty-slot";
import { OutputCard, TriggerCard } from "../nodes/end-cards";
import { ExtraCard } from "../nodes/extra-card";
import type { ExtraId } from "../nodes/extras";
import { StepCard } from "../nodes/step-card";

type Placement = { chainIndex: number };
type StepNode = Node<Placement & { step: Step }, "step">;
type TriggerNode = Node<Placement, "trigger">;
type SlotNode = Node<Placement, "slot">;
type ServerNode = Node<Placement, "server">;
type ExtraNode = Node<Placement & { extra: ExtraId }, "extra">;

export type ChainNode = StepNode | TriggerNode | SlotNode | ServerNode | ExtraNode;

const ANCHORS: readonly { side: Side; position: Position }[] = [
  { side: "top", position: Position.Top },
  { side: "right", position: Position.Right },
  { side: "bottom", position: Position.Bottom },
  { side: "left", position: Position.Left },
];

function CanvasNode({ children }: { children: ReactNode }) {
  return (
    <>
      {ANCHORS.map(({ side, position }) => (
        <Fragment key={side}>
          <Handle id={side} type="source" position={position} isConnectable={false} />
          <Handle id={side} type="target" position={position} isConnectable={false} />
        </Fragment>
      ))}
      <motion.div className="h-full" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }}>
        {children}
      </motion.div>
    </>
  );
}

export const nodeTypes = {
  trigger: ({ selected }: NodeProps<TriggerNode>) => (
    <CanvasNode>
      <TriggerCard selected={selected} />
    </CanvasNode>
  ),
  step: ({ data, selected }: NodeProps<StepNode>) => (
    <CanvasNode>
      <StepCard step={data.step} chainIndex={data.chainIndex} selected={selected} />
    </CanvasNode>
  ),
  extra: ({ data, selected }: NodeProps<ExtraNode>) => (
    <CanvasNode>
      <ExtraCard id={data.extra} selected={selected} />
    </CanvasNode>
  ),
  slot: () => (
    <CanvasNode>
      <EmptySlot />
    </CanvasNode>
  ),
  server: ({ data, selected }: NodeProps<ServerNode>) => (
    <CanvasNode>
      <OutputCard chainIndex={data.chainIndex} selected={selected} />
    </CanvasNode>
  ),
};
