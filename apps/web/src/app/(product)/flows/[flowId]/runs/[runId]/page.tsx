import type { Metadata } from "next";
import { Suspense } from "react";
import { Receipt } from "@/features/flows/receipt/receipt";
import { ReceiptSkeleton } from "@/features/flows/receipt/receipt-skeleton";
import { ProductPage } from "@/shared/ui/product-page";
import { WalletGate } from "@/shared/wallet/wallet-gate";

export const metadata: Metadata = { title: "Receipt" };

export default function ReceiptPage({ params }: PageProps<"/flows/[flowId]/runs/[runId]">) {
  return (
    <ProductPage>
      <Suspense fallback={<ReceiptSkeleton />}>
        {params.then(({ flowId, runId }) => (
          <div key={runId} className="pt-6">
            <WalletGate fallback={<ReceiptSkeleton />}>
              <Receipt flowId={Number(flowId)} runId={Number(runId)} />
            </WalletGate>
          </div>
        ))}
      </Suspense>
    </ProductPage>
  );
}
