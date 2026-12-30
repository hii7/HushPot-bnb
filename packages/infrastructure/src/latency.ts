export type Latency = () => Promise<void>;

export function fixedLatency(milliseconds: number): Latency {
  return () => new Promise((resolve) => setTimeout(resolve, milliseconds));
}
