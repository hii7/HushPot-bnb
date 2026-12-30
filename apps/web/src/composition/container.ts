import {
  makeApproveNextRun,
  makeClaimTestFunds,
  makeFundFlow,
  makeMakePrivate,
  makePublishFlow,
  makeRevokeFlow,
  makeRunFlow,
  makeWithdrawPot,
  type BalanceReader,
  type FlowReader,
  type RunReader,
} from "@hushpot/application";
import {
  createPreviewSeed,
  fixedLatency,
  MemoryBalances,
  MemoryDatabase,
  MemoryFlows,
  MemoryRuns,
  systemClock,
} from "@hushpot/infrastructure";

const PREVIEW_LATENCY_MS = 220;

function createContainer() {
  const clock = systemClock;
  const latency = fixedLatency(PREVIEW_LATENCY_MS);
  const database = new MemoryDatabase(createPreviewSeed(clock.now()), window.sessionStorage);
  const flows = new MemoryFlows(database, latency);
  const runs = new MemoryRuns(database, latency, clock);
  const balances = new MemoryBalances(database, latency);

  return {
    clock,
    flows: flows as FlowReader,
    runs: runs as RunReader,
    balances: balances as BalanceReader,
    publishFlow: makePublishFlow({ flows, balances, clock }),
    fundFlow: makeFundFlow({ flows, balances }),
    withdrawPot: makeWithdrawPot({ flows, balances }),
    approveNextRun: makeApproveNextRun({ flows }),
    revokeFlow: makeRevokeFlow({ flows }),
    runFlow: makeRunFlow({ flows, runs, clock }),
    claimTestFunds: makeClaimTestFunds({ balances }),
    makePrivate: makeMakePrivate({ balances }),
  };
}

export type Container = ReturnType<typeof createContainer>;

let container: Container | undefined;

export function getContainer(): Container {
  container ??= createContainer();
  return container;
}
