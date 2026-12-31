import type { Metadata } from "next";
import { PaymentComparison } from "@/features/privacy/payment-comparison";
import { PrivacyLimits } from "@/features/privacy/privacy-limits";
import { VisibilitySection } from "@/features/privacy/visibility-section";
import { PageHeader } from "@/shared/ui/page-header";
import { ProductPage } from "@/shared/ui/product-page";

export const metadata: Metadata = { title: "Public vs private" };

export default function PrivacyPage() {
  return (
    <ProductPage>
      <PageHeader
        title="Public vs private"
        description="HushPot seals your strategy until its first run, and keeps your amounts encrypted after it. Who was paid, and when, becomes public."
      />
      <PaymentComparison />
      <VisibilitySection />
      <PrivacyLimits />
    </ProductPage>
  );
}
