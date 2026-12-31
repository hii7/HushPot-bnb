import {
  makePublishFlow,
  makeRehearseFlow,
  makeRunFlow,
  type AmountOpener,
  type FeeReader,
  type FlowReader,
  type FundsReader,
  type RunReader,
  type StrategyOpener,
  type WalletConnector,
} from "@hushpot/application";
import {
  BrowserWallet,
  ChainFlows,
  ChainFunds,
  createReader,
  FlowGateway,
  LocalNames,
  LocalStrategyKeys,
  resolveDeployment,
  systemClock,
  Transactions,
  ZamaClient,
  type Deployment,
} from "@hushpot/infrastructure";

type InjectedProvider = ConstructorParameters<typeof BrowserWallet>[1];

const deployment = resolveDeployment(process.env.NEXT_PUBLIC_HUSHPOT_DEPLOYMENT);

export const NETWORK = { isLive: deployment !== null, explorer: deployment?.explorer ?? null };

function createContainer(target: Deployment) {
  const reader = createReader(target);
  const browser = new BrowserWallet(target, (window as { ethereum?: InjectedProvider }).ethereum);
  const zama = new ZamaClient(target, reader, browser);
  const transactions = new Transactions(reader, browser);
  const scope = `${target.chainId}.${target.hushPot}`;
  const names = new LocalNames(window.localStorage, scope);
  const strategyKeys = new LocalStrategyKeys(window.localStorage, scope);
  const chainFlows = new ChainFlows(target, reader, names, strategyKeys, zama);
  const chainFunds = new ChainFunds(target, reader, zama, transactions);
  const gateway = new FlowGateway(target, reader, zama, transactions, strategyKeys);

  return {
    clock: systemClock,
    wallet: browser as WalletConnector,
    flows: chainFlows as FlowReader,
    runs: chainFlows as RunReader,
    amounts: chainFlows as AmountOpener,
    strategies: chainFlows as StrategyOpener,
    funds: chainFunds as FundsReader,
    fees: chainFunds as FeeReader,
    mint: chainFunds.mint.bind(chainFunds),
    makePrivate: chainFunds.makePrivate.bind(chainFunds),
    publishFlow: makePublishFlow({ flows: gateway, names, clock: systemClock }),
    rehearseFlow: makeRehearseFlow({ flows: gateway, clock: systemClock }),
    runFlow: makeRunFlow({ flows: gateway, clock: systemClock }),
    fundFlow: gateway.fund.bind(gateway),
    withdrawPot: gateway.withdraw.bind(gateway),
    approveNextRun: gateway.approve.bind(gateway),
    revokeFlow: gateway.revoke.bind(gateway),
    settleRun: gateway.settle.bind(gateway),
  };
}

export type Container = ReturnType<typeof createContainer>;

let container: Container | undefined;

export function getContainer(): Container {
  if (!deployment) throw new Error("HushPot has no contract address for this network");
  container ??= createContainer(deployment);
  return container;
}
