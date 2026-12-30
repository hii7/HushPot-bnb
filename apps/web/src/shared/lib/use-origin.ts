"use client";

import { useSyncExternalStore } from "react";

const FALLBACK_ORIGIN = "https://hushpot.app";

function subscribe() {
  return () => {};
}

export function useOrigin(): string {
  return useSyncExternalStore(
    subscribe,
    () => window.location.origin,
    () => FALLBACK_ORIGIN,
  );
}
