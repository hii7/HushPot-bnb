import { PlusIcon } from "@phosphor-icons/react/ssr";
import type { Metadata } from "next";
import { ProfileDesk } from "@/features/profile/profile-desk";
import { ButtonLink } from "@/shared/ui/button";
import { PageHeader } from "@/shared/ui/page-header";
import { ProductPage } from "@/shared/ui/product-page";
import { Skeleton } from "@/shared/ui/skeleton";
import { WalletGate } from "@/shared/wallet/wallet-gate";

export const metadata: Metadata = { title: "Profile" };

export default function ProfilePage() {
  return (
    <ProductPage>
      <PageHeader
        title="Profile"
        description="Your wallet and its test money. Test USDC has no value and cannot be cashed out."
        actions={
          <ButtonLink href="/flows/new" icon={<PlusIcon size={16} aria-hidden="true" />}>
            New flow
          </ButtonLink>
        }
      />
      <WalletGate fallback={<Skeleton className="h-[34rem]" />}>
        <ProfileDesk />
      </WalletGate>
    </ProductPage>
  );
}
