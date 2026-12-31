"use client";

import clsx from "clsx";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { isActiveRoute, NAVIGATION, TOP_NAVIGATION } from "./navigation";

export function TopNavigation() {
  const pathname = usePathname();
  return (
    <nav aria-label="Main" className="hidden gap-0.5 md:flex lg:gap-1">
      {TOP_NAVIGATION.map(({ href, label }) => {
        const active = isActiveRoute(pathname, href);
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={clsx(
              "rounded-full px-2.5 py-2 text-sm whitespace-nowrap transition-colors lg:px-3.5",
              active ? "bg-mist text-ink" : "text-slate hover:text-ink",
            )}
          >
            {label}
          </Link>
        );
      })}
    </nav>
  );
}

export function BottomNavigation() {
  const pathname = usePathname();
  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-4 border-t border-line bg-paper pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      {NAVIGATION.map(({ href, label, icon: NavigationIcon }) => {
        const active = isActiveRoute(pathname, href);
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={clsx("grid justify-items-center gap-1 py-2.5 text-xs", active ? "text-ink" : "text-faint")}
          >
            <NavigationIcon size={20} weight={active ? "fill" : "regular"} />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
