import { PlusIcon } from "@phosphor-icons/react/ssr";
import type { Metadata } from "next";
import { TemplateGallery } from "@/features/flow-builder/templates/template-gallery";
import { ButtonLink } from "@/shared/ui/button";
import { PageHeader } from "@/shared/ui/page-header";
import { ProductPage } from "@/shared/ui/product-page";

export const metadata: Metadata = {
  title: "Templates",
  description: "Private payment strategies you can open on the canvas and make your own.",
};

export default function TemplatesPage() {
  return (
    <ProductPage>
      <PageHeader
        title="Private templates"
        description="Pick a flow, then add your wallets and amounts on the canvas. Your strategy is sealed when you publish it."
        actions={
          <ButtonLink href="/flows/new" variant="secondary" icon={<PlusIcon size={16} aria-hidden="true" />}>
            Open the canvas
          </ButtonLink>
        }
      />
      <TemplateGallery />
    </ProductPage>
  );
}
