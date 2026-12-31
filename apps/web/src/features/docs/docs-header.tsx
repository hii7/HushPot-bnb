import clsx from "clsx";
import Link from "next/link";
import { ButtonLink } from "@/shared/ui/button";
import { Logo } from "@/shared/ui/logo";
import { ThemeSwitch } from "@/shared/ui/theme-switch";
import { DOCS_SITE_LINKS } from "./docs-links";

export function DocsHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-paper">
      <div className="page-width flex h-16 items-center justify-between gap-4">
        <div className="flex items-center gap-8">
          <Link href="/" aria-label="HushPot home">
            <Logo />
          </Link>
          <nav aria-label="Site" className="hidden items-center gap-6 text-sm md:flex">
            {DOCS_SITE_LINKS.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                aria-current={href === "/docs" ? "true" : undefined}
                className={clsx("transition-colors hover:text-ink", href === "/docs" ? "text-ink" : "text-slate")}
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-2">
          <ThemeSwitch />
          <ButtonLink href="/flows" size="sm" className="h-10!">
            Open app
          </ButtonLink>
        </div>
      </div>
    </header>
  );
}
