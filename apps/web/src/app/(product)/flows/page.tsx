import { PlusIcon } from "@phosphor-icons/react/ssr";
import type { Metadata } from "next";
import { FlowList } from "@/features/flows/list/flow-list";
import { FlowListSkeleton } from "@/features/flows/list/flow-list-skeleton";
import { ButtonLink } from "@/shared/ui/button";
import { PageHeader } from "@/shared/ui/page-header";
import { ProductPage } from "@/shared/ui/product-page";
import { WalletGate } from "@/shared/wallet/wallet-gate";

export const metadata: Metadata = { title: "Flows" };

export default function FlowsPage() {
  return (
    <ProductPage>
      <PageHeader
        title="Flows"
        description="Your strategies stay sealed until they run. Every run needs your approval first."
        actions={
          <ButtonLink href="/flows/new" icon={<PlusIcon size={16} aria-hidden="true" />}>
            New flow
          </ButtonLink>
        }
      />
      <WalletGate fallback={<FlowListSkeleton />}>
        <FlowList />
      </WalletGate>
    </ProductPage>
  );
}
