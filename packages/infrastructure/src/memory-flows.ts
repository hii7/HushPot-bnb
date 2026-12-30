import type { FlowReader, FlowWriter } from "@hushpot/application";
import { isSameAddress, type Address, type Flow } from "@hushpot/domain";
import type { Latency } from "./latency";
import type { MemoryDatabase } from "./memory-database";

export class MemoryFlows implements FlowReader, FlowWriter {
  constructor(
    private readonly database: MemoryDatabase,
    private readonly latency: Latency,
  ) {}

  async list(owner: Address): Promise<Flow[]> {
    await this.latency();
    return this.database.read().flows.filter((flow) => isSameAddress(flow.owner, owner));
  }

  async find(id: number): Promise<Flow | null> {
    await this.latency();
    return this.database.read().flows.find((flow) => flow.id === id) ?? null;
  }

  async create(flow: Omit<Flow, "id">): Promise<Flow> {
    await this.latency();
    const { flows } = this.database.read();
    const created = { ...flow, id: Math.max(0, ...flows.map((entry) => entry.id)) + 1 };
    this.database.write({ flows: [created, ...flows] });
    return created;
  }

  async update(flow: Flow): Promise<void> {
    await this.latency();
    const { flows } = this.database.read();
    this.database.write({ flows: flows.map((entry) => (entry.id === flow.id ? flow : entry)) });
  }
}
