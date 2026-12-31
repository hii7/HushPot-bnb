"use client";

import { CompassIcon } from "@phosphor-icons/react";
import clsx from "clsx";
import { usePathname } from "next/navigation";
import { useTourStore } from "@/shared/stores/tour-store";
import { PLACES } from "./places";

function takeTour() {
  const { phase, request } = useTourStore.getState();
  if (phase === "running") document.getElementById("tour-card")?.focus();
  else request();
}

export function TourButton({ className, children }: { className?: string; children?: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-label="Take the tour"
      title="Take the tour"
      onClick={takeTour}
      className={clsx(
        "h-10 shrink-0 items-center gap-2 rounded-full bg-paper text-sm text-ink ring-1 ring-line transition-colors hover:bg-mist",
        className,
      )}
    >
      <CompassIcon size={18} aria-hidden="true" />
      {children}
    </button>
  );
}

export function PageEndTourButton() {
  if (PLACES.canvas.matches(usePathname())) return null;
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-20 flex justify-center md:bottom-7 min-[1120px]:hidden">
      <TourButton className="pointer-events-auto inline-flex px-4">Take the tour</TourButton>
    </div>
  );
}
