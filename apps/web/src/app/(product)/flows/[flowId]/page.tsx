import type { Metadata } from "next";
import { Suspense } from "react";
import { FlowDetail } from "@/features/flows/detail/flow-detail";
import { FlowDetailSkeleton } from "@/features/flows/detail/flow-detail-skeleton";
import { ProductPage } from "@/shared/ui/product-page";

export const metadata: Metadata = { title: "Flow" };

export default function FlowPage({ params }: PageProps<"/flows/[flowId]">) {
  return (
    <ProductPage>
      <Suspense fallback={<FlowDetailSkeleton />}>
        {params.then(({ flowId }) => (
          <FlowDetail flowId={Number(flowId)} />
        ))}
      </Suspense>
    </ProductPage>
  );
}
