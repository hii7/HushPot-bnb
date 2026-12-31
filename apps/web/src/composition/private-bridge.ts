import type { BridgeQuotes } from "@hushpot/application";

let quotes: Promise<BridgeQuotes> | undefined;

export function getBridgeQuotes(): Promise<BridgeQuotes> {
  quotes ??= import("@hushpot/infrastructure/private-bridge").then(({ NearQuotes }) => new NearQuotes());
  return quotes;
}
