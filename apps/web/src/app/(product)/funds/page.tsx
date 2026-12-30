import type { Metadata } from "next";
import { FundsDesk } from "@/features/funds/funds-desk";
import { NetworkChip } from "@/shared/brand/network-chip";
import { NextStep } from "@/features/funds/next-step";
import { PageHeader } from "@/shared/ui/page-header";
import { ProductPage } from "@/shared/ui/product-page";

export const metadata: Metadata = { title: "Funds" };

export default function FundsPage() {
  return (
    <ProductPage>
      <PageHeader
        title="Funds"
        description="Get test money, then make it private. Test USDC has no value and cannot be cashed out."
        actions={<NetworkChip className="lg:hidden" />}
      />
      <FundsDesk />
      <NextStep />
    </ProductPage>
  );
}
