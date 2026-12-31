import type { Flow } from "@hushpot/domain";
import type { Balances } from "@hushpot/application";
import { useFlowStore } from "@/shared/stores/flow-store";
import { useTourStore } from "@/shared/stores/tour-store";
import { useWalletStore, type WalletStatus } from "@/shared/stores/wallet-store";

export type World = {
  path: string;
  wallet: WalletStatus;
  balances: Balances | null;
  hasConverted: boolean;
  flow: Flow | null;
  flowSealed: boolean;
  receiptOpened: boolean | undefined;
};

export function readWorld(): World {
  const { status, account, balances } = useWalletStore.getState();
  const { found, sealed, runs } = useFlowStore.getState();
  const path = window.location.pathname;
  const [flowId, runId] = (path.match(/^\/flows\/(\d+)(?:\/runs\/(\d+))?$/) ?? []).slice(1).map(Number);
  const run = flowId === undefined ? undefined : runs[flowId]?.find(({ id }) => id === runId);
  return {
    path,
    wallet: status,
    balances,
    hasConverted: account !== null && useTourStore.getState().convertedBy === account,
    flow: (flowId !== undefined && found[flowId]) || null,
    flowSealed: flowId !== undefined && flowId in sealed,
    receiptOpened: run?.results.some(({ paid }) => paid !== null),
  };
}
