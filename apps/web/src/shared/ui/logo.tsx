import clsx from "clsx";

type LogoLook = { onNavy?: boolean };

const POT_PATH =
  "M4.5 8h8v7.4a1.6 1.6 0 0 0 1.6 1.6h3.8a1.6 1.6 0 0 0 1.6-1.6V8h8a2 2 0 0 1 2 2v12a8 8 0 0 1-8 8h-2v-5.8a1.6 1.6 0 0 0-1.6-1.6h-3.8a1.6 1.6 0 0 0-1.6 1.6V30h-2a8 8 0 0 1-8-8V10a2 2 0 0 1 2-2Z";

export function LogoMark({ className, onNavy = false }: LogoLook & { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={clsx("size-6", className)}>
      <path d={POT_PATH} fill="currentColor" />
      <rect x="14.2" y="2" width="3.6" height="12" rx="1.8" fill={onNavy ? "currentColor" : "var(--color-seal)"} />
    </svg>
  );
}

export function Logo({ onNavy = false }: LogoLook) {
  return (
    <span className="inline-flex items-center gap-1.5 text-lg sm:gap-2 sm:text-[1.3125rem] leading-none font-bold tracking-[-0.055em]">
      <LogoMark onNavy={onNavy} className="-mt-0.5 size-6 sm:size-[1.625rem]" />
      HushPot
    </span>
  );
}
