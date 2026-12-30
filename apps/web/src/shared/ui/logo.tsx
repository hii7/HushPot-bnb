import clsx from "clsx";

type LogoLook = { onNavy?: boolean };

export function LogoMark({ className, onNavy = false }: LogoLook & { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={clsx("size-6", className)}>
      <path d="M4 9.5h16v5.25A6.25 6.25 0 0 1 13.75 21h-3.5A6.25 6.25 0 0 1 4 14.75V9.5Z" fill="currentColor" />
      <path d="M8 3.5v3M12 2v4.5M16 3.5v3" stroke={onNavy ? "currentColor" : "var(--color-seal)"} strokeWidth="1.75" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({ onNavy = false }: LogoLook) {
  return (
    <span className="inline-flex items-center gap-2 text-lg tracking-[-0.045em]">
      <LogoMark onNavy={onNavy} />
      HushPot
    </span>
  );
}
