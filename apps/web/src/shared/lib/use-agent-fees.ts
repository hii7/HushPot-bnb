"use client";

import type { Address } from "@hushpot/domain";
import { useEffect, useState } from "react";
import { getContainer, NETWORK } from "@/composition/container";

export function useAgentNeedsFees(agent: Address | null): boolean {
  const [empty, setEmpty] = useState<Address | null>(null);

  useEffect(() => {
    if (!agent || !NETWORK.isLive) return;
    let current = true;
    getContainer()
      .fees.feeBalance(agent)
      .then((balance) => current && setEmpty(balance === 0n ? agent : null))
      .catch(() => undefined);
    return () => {
      current = false;
    };
  }, [agent]);

  return agent !== null && empty === agent;
}
