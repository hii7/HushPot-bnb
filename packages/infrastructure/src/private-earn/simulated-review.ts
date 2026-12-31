import {
  HttpASPDataProvider,
  MerkleService,
  type EventSnapshot,
  type Hash,
  type Hex,
  type IASPDataProvider,
  type IHashService,
  type LabelStatus,
  type LeafCacheSeed,
  type PublicKey,
  type SnapshotLeaf,
} from "@0xbow/privacy-pools-v2-sdk";
import { numberToHex } from "viem";
import type { SimulationRecord } from "./simulation-record";

type Dated = { blockNumber: Hex | null };

function seedFrom(rows: readonly SnapshotLeaf[], toBlock: bigint): LeafCacheSeed {
  const leaves: Hash[] = [];
  for (const { leaf, leafIndex } of rows) if (leaf && leafIndex) leaves[Number(leafIndex)] = leaf;
  return { toBlock, leaves };
}

export class SimulatedReview implements IASPDataProvider {
  private readonly merkle: MerkleService;
  private snapshot: Promise<EventSnapshot> | null = null;

  constructor(
    private readonly live: HttpASPDataProvider,
    private readonly hashes: IHashService,
    private readonly record: SimulationRecord,
    private readonly forkBlock: bigint,
  ) {
    this.merkle = new MerkleService({ hashService: hashes });
  }

  async getLeaves(): Promise<Hash[]> {
    return this.record.approved.map((label) => this.hashes.hash([label]) as Hash);
  }

  async getRoot(): Promise<Hash> {
    return this.merkle.computeRoot(await this.getLeaves());
  }

  async getLabelStatus(label: Hash): Promise<LabelStatus> {
    return { status: (await this.getLeaves()).includes(label) ? "approved" : "pending" };
  }

  getASPPublicKey(): Promise<PublicKey> {
    return this.live.getASPPublicKey();
  }

  getEventSnapshot(): Promise<EventSnapshot> {
    this.snapshot ??= this.loadSnapshot().catch((error: unknown) => {
      this.snapshot = null;
      throw error;
    });
    return this.snapshot;
  }

  async getNoteEvents() {
    const { events } = await this.live.getNoteEvents();
    return { events: events.filter(this.isBeforeFork), lastSyncedBlock: this.coveredBlock };
  }

  async leafSeeds() {
    const { leaves, keystoreLeaves } = await this.getEventSnapshot();
    return {
      stateLeafCacheSeed: seedFrom(leaves, this.forkBlock),
      keystoreLeafCacheSeed: seedFrom(keystoreLeaves, this.forkBlock),
    };
  }

  private get coveredBlock(): Hex {
    return numberToHex(this.forkBlock + 1n);
  }

  private readonly isBeforeFork = ({ blockNumber }: Dated) =>
    blockNumber !== null && BigInt(blockNumber) <= this.forkBlock;

  private async loadSnapshot(): Promise<EventSnapshot> {
    const snapshot = await this.live.getEventSnapshot();
    return {
      ...snapshot,
      snapshotBlockNumber: this.coveredBlock,
      deposits: snapshot.deposits.filter(this.isBeforeFork),
      transacts: snapshot.transacts.filter(this.isBeforeFork),
      ragequits: snapshot.ragequits.filter(this.isBeforeFork),
      leaves: snapshot.leaves.filter(this.isBeforeFork),
      keystoreLeaves: snapshot.keystoreLeaves.filter(this.isBeforeFork),
    };
  }
}
