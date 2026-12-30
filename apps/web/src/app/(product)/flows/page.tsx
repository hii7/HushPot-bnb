import { PlusIcon } from "@phosphor-icons/react/ssr";
import type { Metadata } from "next";
import { FlowList } from "@/features/flows/list/flow-list";
import { ButtonLink } from "@/shared/ui/button";
import { PageHeader } from "@/shared/ui/page-header";
import { ProductPage } from "@/shared/ui/product-page";

export const metadata: Metadata = { title: "Flows" };

export default function FlowsPage() {
  return (
    <ProductPage>
      <PageHeader
        title="Flows"
        description="Every run needs your approval first. Recipients and limits stay locked."
        actions={
          <ButtonLink href="/flows/new" icon={<PlusIcon size={16} aria-hidden="true" />}>
            New flow
          </ButtonLink>
        }
      />
      <FlowList />
    </ProductPage>
  );
}
