import { Suspense } from "react";
import { DocsShell } from "@/features/docs/docs-shell";
import { LandingFooter } from "@/features/landing/landing-footer";

export default function DocsLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="bg-paper">
      <Suspense>
        <DocsShell>{children}</DocsShell>
      </Suspense>
      <div className="border-t border-line">
        <LandingFooter />
      </div>
    </div>
  );
}
