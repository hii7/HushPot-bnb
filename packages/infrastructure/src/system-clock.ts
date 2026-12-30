import type { Clock } from "@hushpot/application";

export const systemClock: Clock = { now: () => Date.now() };
