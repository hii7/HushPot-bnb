import Link from "next/link";
import { ArrowRightIcon } from "@phosphor-icons/react/ssr";
import clsx from "clsx";
import { BrandLogo } from "@/shared/brand/brand-logo";

type RequestCardProps = { title: string; detail: string; action: string; href: string; surface: string };

export function RequestCard({ title, detail, action, href, surface }: RequestCardProps) {
  return (
    <div className={clsx("flex flex-wrap items-center gap-x-3 gap-y-4 rounded-panel p-4", surface)}>
      <BrandLogo name="hushpot" size={40} />
      <div className="min-w-40 flex-1">
        <p className="text-base leading-snug">{title}</p>
        <p className="text-sm text-slate">{detail}</p>
      </div>
      <Link
        href={href}
        className="inline-flex h-10 items-center gap-2 rounded-full bg-ink px-4 text-sm text-paper transition-colors hover:bg-ink/85"
      >
        {action}
        <ArrowRightIcon size={16} aria-hidden="true" />
      </Link>
    </div>
  );
}
