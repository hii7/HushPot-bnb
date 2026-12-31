import type { Hex } from "viem";
import { generatePrivateKey } from "viem/accounts";

const STORAGE_KEY = "hushpot.simulated-mainnet";

type Saved = { key: Hex; deposited: string; approved: Hex[] };

export class SimulationRecord {
  private saved: Saved;

  constructor(private readonly storage: Storage) {
    const text = storage.getItem(STORAGE_KEY);
    this.saved = text ? (JSON.parse(text) as Saved) : { key: generatePrivateKey(), deposited: "0", approved: [] };
    this.write({});
  }

  get key(): Hex {
    return this.saved.key;
  }

  get deposited(): bigint {
    return BigInt(this.saved.deposited);
  }

  get approved(): readonly Hex[] {
    return this.saved.approved;
  }

  recordDeposit(amount: bigint) {
    this.write({ deposited: amount.toString() });
  }

  recordApproval(label: Hex) {
    this.write({ approved: [...new Set([...this.saved.approved, label])] });
  }

  private write(change: Partial<Saved>) {
    this.saved = { ...this.saved, ...change };
    this.storage.setItem(STORAGE_KEY, JSON.stringify(this.saved));
  }
}
