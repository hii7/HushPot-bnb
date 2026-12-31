import Link from "next/link";
import { Suspense } from "react";
import { NoticeRegion } from "@/features/shell/notice-region";
import { BottomNavigation, TopNavigation } from "@/features/shell/product-navigation";
import { WalletSummary } from "@/features/shell/wallet-summary";
import { Logo } from "@/shared/ui/logo";
import { WalletSession } from "@/shared/wallet/wallet-session";
import { ThemeSwitch } from "@/shared/ui/theme-switch";

export default function ProductLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <header className="sticky top-0 z-30 border-b border-line bg-paper">
        <div className="page-width flex h-16 items-center justify-between gap-2 sm:gap-4">
          <div className="flex items-center gap-4 lg:gap-8">
            <Link href="/" aria-label="HushPot home">
              <Logo />
            </Link>
            <Suspense>
              <TopNavigation />
            </Suspense>
          </div>
          <div className="flex items-center gap-2">
            <WalletSummary />
            <ThemeSwitch />
          </div>
        </div>
      </header>
      <main className="pb-28 md:pb-20">{children}</main>
      <Suspense>
        <BottomNavigation />
      </Suspense>
      <NoticeRegion />
      <WalletSession />
    </>
  );
}
