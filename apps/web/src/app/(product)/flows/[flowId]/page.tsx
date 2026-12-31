import type { Metadata } from "next";
import { Suspense } from "react";
import { FlowDetail } from "@/features/flows/detail/flow-detail";
import { FlowDetailSkeleton } from "@/features/flows/detail/flow-detail-skeleton";
import { ProductPage } from "@/shared/ui/product-page";
import { WalletGate } from "@/shared/wallet/wallet-gate";

export const metadata: Metadata = { title: "Flow" };

export default function FlowPage({ params }: PageProps<"/flows/[flowId]">) {
  return (
    <ProductPage>
      <Suspense fallback={<FlowDetailSkeleton />}>
        {params.then(({ flowId }) => (
          <div key={flowId} className="pt-6">
            <WalletGate fallback={<FlowDetailSkeleton />}>
              <FlowDetail flowId={Number(flowId)} />
            </WalletGate>
          </div>
        ))}
      </Suspense>
    </ProductPage>
  );
}
