import type { Metadata } from "next";
import { AgentBoundaries } from "@/features/connect/agent-boundaries";
import { ConnectDesk } from "@/features/connect/connect-desk";
import { PageHeader } from "@/shared/ui/page-header";
import { ProductPage } from "@/shared/ui/product-page";

export const metadata: Metadata = { title: "Connect AI" };

export default function ConnectPage() {
  return (
    <ProductPage>
      <PageHeader
        title="Connect AI"
        description="Give your AI agent the URL of one flow. It can run that flow after you approve, and nothing else."
      />
      <ConnectDesk />
      <AgentBoundaries />
    </ProductPage>
  );
}
