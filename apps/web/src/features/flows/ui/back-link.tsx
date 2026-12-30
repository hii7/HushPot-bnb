import { ArrowLeftIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import type { ReactNode } from "react";

export function BackLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex justify-self-start min-h-10 items-center gap-2 text-sm text-slate transition-colors hover:text-ink"
    >
      <ArrowLeftIcon size={16} aria-hidden="true" />
      {children}
    </Link>
  );
}
