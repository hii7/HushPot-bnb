import { bridgeQuotes } from "@/composition/bridge-quotes";

export const maxDuration = 30;

export function POST(request: Request) {
  return bridgeQuotes.quote(request);
}
