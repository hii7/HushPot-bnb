"use client";

import { useMemo } from "react";
import { useFlowStore } from "./flow-store";
import { useWalletStore } from "./wallet-store";

export function useOwnSealed(): readonly number[] {
  const sealed = useFlowStore((state) => state.sealed);
  const account = useWalletStore((state) => state.account);
  return useMemo(
    () =>
      Object.values(sealed)
        .filter(({ owner }) => owner === account)
        .map(({ id }) => id),
    [sealed, account],
  );
}
