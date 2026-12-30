import type { Address, Flow, Run } from "@hushpot/domain";

export interface FlowReader {
  list(owner: Address): Promise<Flow[]>;
  find(id: number): Promise<Flow | null>;
}

export interface FlowWriter {
  create(flow: Omit<Flow, "id">): Promise<Flow>;
  update(flow: Flow): Promise<void>;
}

export interface RunReader {
  listByFlow(flowId: number): Promise<Run[]>;
  find(flowId: number, runId: number): Promise<Run | null>;
}

export interface RunWriter {
  record(run: Omit<Run, "id" | "txHash">): Promise<Run>;
}

export type Balances = {
  publicUsdc: bigint;
  privateUsdc: bigint;
};

export interface BalanceReader {
  read(account: Address): Promise<Balances>;
}

export interface BalanceWriter {
  write(account: Address, balances: Balances): Promise<void>;
}

export interface Clock {
  now(): number;
}
