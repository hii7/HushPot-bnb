import Link from "next/link";
import { ButtonLink } from "@/shared/ui/button";
import { Logo } from "@/shared/ui/logo";
import { ThemeSwitch } from "@/shared/ui/theme-switch";
import { SECTION_LINKS } from "./links";

export function LandingHeader() {
  return (
    <header className="absolute inset-x-0 top-0 z-30">
      <div className="page-width flex h-20 items-center justify-between gap-6">
        <div className="flex h-12 items-center rounded-control bg-cream/50 px-3 backdrop-blur-md md:pr-0 md:pl-4">
          <Link href="/" aria-label="HushPot home" className="flex h-11 items-center">
            <Logo />
          </Link>
          <nav aria-label="On this page" className="hidden px-4 text-sm md:flex">
            {SECTION_LINKS.map(({ href, label }) => (
              <a key={href} href={href} className="flex h-11 items-center px-4 transition-opacity hover:opacity-60">
                {label}
              </a>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-2">
          <ThemeSwitch className="bg-cream/50 backdrop-blur-md" />
          <ButtonLink href="/flows" variant="accent">
            Open app
          </ButtonLink>
        </div>
      </div>
    </header>
  );
}
