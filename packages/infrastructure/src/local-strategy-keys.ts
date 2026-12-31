import type { StrategyKeyBook } from "@hushpot/application";
import type { Address } from "@hushpot/domain";

export class LocalStrategyKeys implements StrategyKeyBook {
  constructor(
    private readonly storage: Pick<Storage, "getItem" | "setItem">,
    private readonly scope: string,
  ) {}

  read(flowId: number, viewer: Address | null): string | null {
    return viewer && this.storage.getItem(this.place(flowId, viewer));
  }

  save(flowId: number, viewer: Address, key: string): void {
    this.storage.setItem(this.place(flowId, viewer), key);
  }

  private place(flowId: number, viewer: Address): string {
    return `hushpot.strategy.${this.scope}.${viewer}.${flowId}`.toLowerCase();
  }
}
