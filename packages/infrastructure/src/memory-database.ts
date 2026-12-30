import type { Balances } from "@hushpot/application";
import type { Address, Flow, Run } from "@hushpot/domain";

export type Snapshot = {
  flows: Flow[];
  runs: Run[];
  balances: Record<Address, Balances>;
};

export interface KeyValueStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

const STORAGE_KEY = "hushpot.preview.v1";
const BIGINT_PATTERN = /^-?\d+n$/;

function encode(_key: string, value: unknown) {
  return typeof value === "bigint" ? `${value}n` : value;
}

function decode(_key: string, value: unknown) {
  return typeof value === "string" && BIGINT_PATTERN.test(value) ? BigInt(value.slice(0, -1)) : value;
}

export class MemoryDatabase {
  private snapshot: Snapshot;

  constructor(
    seed: Snapshot,
    private readonly storage: KeyValueStorage,
  ) {
    this.snapshot = this.restore() ?? seed;
  }

  read(): Snapshot {
    return this.snapshot;
  }

  write(change: Partial<Snapshot>): void {
    this.snapshot = { ...this.snapshot, ...change };
    this.storage.setItem(STORAGE_KEY, JSON.stringify(this.snapshot, encode));
  }

  private restore(): Snapshot | null {
    const stored = this.storage.getItem(STORAGE_KEY);
    if (!stored) return null;
    try {
      return JSON.parse(stored, decode) as Snapshot;
    } catch {
      return null;
    }
  }
}
