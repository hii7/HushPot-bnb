import type { Metadata } from "next";
import { FlowBuilder } from "@/features/flow-builder/flow-builder";

export const metadata: Metadata = {
  title: "New flow",
  description: "Compose a flow, lock its recipients and limits, and publish it as one MCP URL.",
};

export default function NewFlowPage() {
  return <FlowBuilder />;
}
