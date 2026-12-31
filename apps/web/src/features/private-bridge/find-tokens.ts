import type { BridgeToken } from "@hushpot/application";

function distance({ symbol }: BridgeToken, words: readonly string[]): number {
  const name = symbol.toLowerCase();
  if (words.includes(name)) return 0;
  return words.some((word) => name.startsWith(word)) ? 1 : 2;
}

export function findTokens(tokens: readonly BridgeToken[], query: string): readonly BridgeToken[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (words.length === 0) return tokens;
  return tokens
    .filter(({ symbol, chain }) => words.every((word) => `${symbol} ${chain}`.toLowerCase().includes(word)))
    .toSorted((a, b) => distance(a, words) - distance(b, words));
}
