import type { EarnSimulation, PrivateEarn } from "@hushpot/application";

const RPC_URL = process.env.NEXT_PUBLIC_SIMULATED_MAINNET_RPC ?? "http://127.0.0.1:8556";

let earn: Promise<PrivateEarn & EarnSimulation> | undefined;

export function getPrivateEarn(): Promise<PrivateEarn & EarnSimulation> {
  earn ??= import("@hushpot/infrastructure/private-earn").then(
    ({ PrivacyPoolsEarn }) => new PrivacyPoolsEarn(RPC_URL, window.localStorage),
  );
  return earn;
}
