import type { Metadata } from "next";
import { FlowBuilder } from "@/features/flow-builder/flow-builder";
import { EarnPanel } from "@/features/private-earn/earn-panel";

export const metadata: Metadata = {
  title: "New flow",
  description: "Compose a private strategy, lock its recipients and limits, and publish it as one MCP URL.",
};

export default function NewFlowPage() {
  return <FlowBuilder privateEarn={<EarnPanel />} />;
}
