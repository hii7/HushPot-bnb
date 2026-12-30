"use client";

import { MoonIcon, SunIcon } from "@phosphor-icons/react";
import clsx from "clsx";
import { toggleColorMode } from "@/shared/lib/color-mode";

export function ThemeSwitch({ className }: { className?: string }) {
  return (
    <button
      type="button"
      aria-label="Switch between light and dark mode"
      onClick={toggleColorMode}
      className={clsx(
        "grid size-10 shrink-0 place-items-center rounded-full bg-paper text-ink ring-1 ring-line transition-colors hover:bg-mist",
        className,
      )}
    >
      <MoonIcon size={18} aria-hidden="true" className="night:hidden" />
      <SunIcon size={18} aria-hidden="true" className="hidden night:block" />
    </button>
  );
}
