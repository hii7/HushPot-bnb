import type { BalanceReader, Balances, BalanceWriter } from "@hushpot/application";
import type { Address } from "@hushpot/domain";
import type { Latency } from "./latency";
import type { MemoryDatabase } from "./memory-database";

const EMPTY: Balances = { publicUsdc: 0n, privateUsdc: 0n };

export class MemoryBalances implements BalanceReader, BalanceWriter {
  constructor(
    private readonly database: MemoryDatabase,
    private readonly latency: Latency,
  ) {}

  async read(account: Address): Promise<Balances> {
    await this.latency();
    return this.database.read().balances[account] ?? EMPTY;
  }

  async write(account: Address, balances: Balances): Promise<void> {
    this.database.write({ balances: { ...this.database.read().balances, [account]: balances } });
  }
}
