import type { FlowNameBook, FlowNames } from "@hushpot/application";

export class LocalNames implements FlowNameBook {
  constructor(
    private readonly storage: Pick<Storage, "getItem" | "setItem">,
    private readonly scope: string,
  ) {}

  read(flowId: number): FlowNames | null {
    const stored = this.storage.getItem(this.key(flowId));
    if (!stored) return null;
    try {
      return JSON.parse(stored) as FlowNames;
    } catch {
      return null;
    }
  }

  save(flowId: number, names: FlowNames): void {
    this.storage.setItem(this.key(flowId), JSON.stringify(names));
  }

  private key(flowId: number): string {
    return `hushpot.names.${this.scope}.${flowId}`.toLowerCase();
  }
}
