import type { Address, Flow, OpenFlow, Run, SealedAmount, SealedFlow, StepInput } from "@hushpot/domain";
import type { Result } from "./result";

export type WalletFailure = "no-wallet" | "rejected" | "wrong-network" | "no-gas" | "unavailable";

export type FlowFailure = WalletFailure | "not-found" | "not-owner" | "revoked";

export type FundFailure = FlowFailure | "insufficient-balance";

export type RunFailure =
  | FlowFailure
  | "expired"
  | "too-early"
  | "needs-approval"
  | "wrong-recipient"
  | "missing-amount";

export type WalletSession = { account: Address; onRightNetwork: boolean };

export interface WalletConnector {
  isInstalled(): boolean;
  current(): Promise<WalletSession | null>;
  connect(): Promise<Result<WalletSession, WalletFailure>>;
  switchNetwork(): Promise<Result<WalletSession, WalletFailure>>;
  watch(onChange: () => void): () => void;
}

export interface FlowReader {
  list(owner: Address): Promise<(Flow | SealedFlow)[]>;
  find(id: number, viewer: Address | null): Promise<Flow | SealedFlow | null>;
}

export interface RunReader {
  listByFlow(flow: Flow): Promise<Run[]>;
  findTransaction(run: Run): Promise<string | null>;
}

export interface StrategyOpener {
  openStrategies(viewer: Address, flowIds: readonly number[]): Promise<Result<null, WalletFailure>>;
}

export interface AmountOpener {
  openFlow(flow: Flow): Promise<Result<Flow, WalletFailure>>;
  openRuns(flow: Flow, runs: readonly Run[]): Promise<Result<Run[], WalletFailure>>;
}

export type NewFlow = Omit<OpenFlow, "id" | "strategyKey">;

export type PublishStage = "encrypting" | "confirming-once" | "creating" | "funding" | "approving";

export type PublishedFlow = { flowId: number; funding: Result<null, FundFailure> };

export interface FlowWriter {
  rehearse(flow: NewFlow): Promise<Result<bigint, FlowFailure>>;
  publish(
    flow: NewFlow,
    approveFirstRun: boolean,
    onStage: (stage: PublishStage) => void,
  ): Promise<Result<PublishedFlow, FundFailure>>;
  fund(flowId: number, amount: bigint): Promise<Result<null, FundFailure>>;
  withdraw(flowId: number): Promise<Result<null, FlowFailure>>;
  approve(flowId: number): Promise<Result<null, FlowFailure>>;
  revoke(flowId: number): Promise<Result<null, FlowFailure>>;
  run(flow: Flow, inputs: readonly StepInput[]): Promise<Result<number, RunFailure>>;
  settle(flow: Flow, run: Run): Promise<Result<null, FlowFailure>>;
}

export type FlowNames = { name: string; labels: string[] };

export interface FlowNameBook {
  read(flowId: number): FlowNames | null;
  save(flowId: number, names: FlowNames): void;
}

export interface StrategyKeyBook {
  read(flowId: number, viewer: Address | null): string | null;
  save(flowId: number, viewer: Address, key: string): void;
}

export type Balances = { publicUsdc: bigint; privateUsdc: SealedAmount };

export interface FeeReader {
  feeBalance(account: Address): Promise<bigint>;
}

export interface FundsReader {
  read(account: Address): Promise<Balances>;
  openPrivate(account: Address): Promise<Result<bigint, WalletFailure>>;
}

export interface FundsWriter {
  mint(account: Address, amount: bigint): Promise<Result<null, WalletFailure>>;
  makePrivate(account: Address, amount: bigint): Promise<Result<null, WalletFailure | "insufficient-balance">>;
}

export interface Clock {
  now(): number;
}

