import Link from "next/link";
import { DotMatrix } from "./dot-matrix";
import { POT_MARK } from "./dot-shapes";
import { FOOTER_COLUMNS } from "./links";

export function LandingFooter() {
  return (
    <footer data-scene="footer" className="page-width relative grid gap-14 pt-20 pb-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:pt-28">
      <div className="grid gap-8 max-lg:order-last">
        <span className="flex items-end gap-3 text-[3.5rem] leading-none tracking-[-0.06em]">
          <DotMatrix rows={POT_MARK} className="h-14 text-seal" />
          <span data-part="wordmark" className="font-bold">HushPot</span>
        </span>
        <p className="max-w-[40em] text-sm text-ink/70">
          BSC testnet preview. MCP URLs are not live yet. Contracts are not audited.
        </p>
      </div>
      <div className="grid grid-cols-2 gap-x-10 gap-y-10 sm:grid-cols-3 lg:gap-x-20">
        {FOOTER_COLUMNS.map(({ title, links }) => (
          <nav key={title} data-part="column" aria-label={title}>
            <h2 className="pb-2 text-lg">{title}</h2>
            <ul>
              {links.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="flex min-h-10 items-center text-sm text-ink/70 transition-colors hover:text-ink">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
    </footer>
  );
}
