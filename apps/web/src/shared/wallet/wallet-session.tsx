"use client";

import { useEffect } from "react";
import { useWalletStore } from "@/shared/stores/wallet-store";

export function WalletSession() {
  const start = useWalletStore((state) => state.start);
  useEffect(() => start(), [start]);
  return null;
}
