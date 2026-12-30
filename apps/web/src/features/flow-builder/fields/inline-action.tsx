import type { ReactNode } from "react";

type InlineActionProps = { onClick: () => void; pressed?: boolean; children: ReactNode };

export function InlineAction({ onClick, pressed, children }: InlineActionProps) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className="min-h-10 justify-self-start text-left text-xs text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-ink"
    >
      {children}
    </button>
  );
}
