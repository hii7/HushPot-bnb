"use client";

import { useEffect, useState } from "react";

export function useReveal() {
  const [revealed, setRevealed] = useState(false);

  useEffect(() => () => setRevealed(false), []);

  return [revealed, setRevealed] as const;
}
