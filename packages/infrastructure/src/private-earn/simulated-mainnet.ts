import {
  concat,
  createPublicClient,
  createWalletClient,
  encodeAbiParameters,
  erc20Abi,
  http,
  keccak256,
  numberToHex,
  pad,
  parseAbi,
  parseEther,
  toBytes,
  type Address,
  type Hex,
  type LocalAccount,
} from "viem";
import { bsc } from "viem/chains";
import { ACCESS_ROUTER, POOL, RELAYER, USDT_YIELD } from "./addresses";

export type PoolCall = { to: Address; data: Hex; value?: bigint };

const STARTING_USDT = parseEther("1000");
const STARTING_BNB = numberToHex(parseEther("1"));
const USDT_BALANCES_SLOT = 1n;
const ROLES_SLOT = 0n;
const POSTMAN_ROLE = keccak256(toBytes("POSTMAN_ROLE"));
const SECONDS_PER_DAY = 86_400;
const aspRegistryAbi = parseAbi(["function updateASPRoot(uint256 root, bytes ipfsCid)"]);

function mappingSlot(key: Hex, slot: Hex): Hex {
  return keccak256(concat([pad(key), slot]));
}

function withMargin(gas: bigint): bigint {
  return (gas * 13n) / 10n;
}

export class SimulatedMainnet {
  readonly reader;
  readonly wallet;

  constructor(
    readonly rpcUrl: string,
    readonly account: LocalAccount,
  ) {
    const transport = http(rpcUrl);
    this.reader = createPublicClient({ chain: bsc, transport });
    this.wallet = createWalletClient({ account, chain: bsc, transport });
  }

  async forkBlock(): Promise<bigint> {
    const { forkConfig } = await this.rpc<{ forkConfig: { forkBlockNumber: number } }>("anvil_nodeInfo");
    const block = BigInt(forkConfig.forkBlockNumber);
    if ((await this.reader.getBlockNumber()) === block) await this.rpc("evm_mine");
    return block;
  }

  async fundOnce(): Promise<void> {
    const { address } = this.account;
    if ((await this.reader.getBalance({ address })) > 0n) return;
    const slot = mappingSlot(address, numberToHex(USDT_BALANCES_SLOT, { size: 32 }));
    await this.rpc("anvil_setStorageAt", USDT_YIELD.underlying, slot, numberToHex(STARTING_USDT, { size: 32 }));
    await this.rpc("anvil_setBalance", address, STARTING_BNB);
  }

  usdtOf(owner: Address): Promise<bigint> {
    return this.reader.readContract({
      address: USDT_YIELD.underlying,
      abi: erc20Abi,
      functionName: "balanceOf",
      args: [owner],
    });
  }

  async send(call: PoolCall): Promise<void> {
    const gas = withMargin(await this.reader.estimateGas({ account: this.account.address, ...call }));
    await this.confirm(await this.wallet.sendTransaction({ ...call, gas }));
  }

  async relay({ to, data }: PoolCall): Promise<void> {
    await this.rpc("anvil_impersonateAccount", RELAYER);
    await this.rpc("anvil_setBalance", RELAYER, STARTING_BNB);
    const gas = withMargin(await this.reader.estimateGas({ account: RELAYER, to, data }));
    await this.confirm(await this.rpc<Hex>("eth_sendTransaction", { from: RELAYER, to, data, gas: numberToHex(gas) }));
  }

  async publishApprovals(root: Hex): Promise<void> {
    const role = encodeAbiParameters([{ type: "bytes32" }, { type: "uint256" }], [POSTMAN_ROLE, ROLES_SLOT]);
    const slot = mappingSlot(this.account.address, keccak256(role));
    await this.rpc("anvil_setStorageAt", ACCESS_ROUTER, slot, numberToHex(1, { size: 32 }));
    const hash = await this.wallet.writeContract({
      address: POOL.aspRegistryAddress,
      abi: aspRegistryAbi,
      functionName: "updateASPRoot",
      args: [BigInt(root), "0x00"],
    });
    await this.confirm(hash);
  }

  async skipDays(days: number): Promise<void> {
    await this.rpc("evm_increaseTime", days * SECONDS_PER_DAY);
    await this.rpc("evm_mine");
  }

  private async confirm(hash: Hex): Promise<void> {
    const { status } = await this.reader.waitForTransactionReceipt({ hash });
    if (status !== "success") throw new Error("The simulated transaction failed");
  }

  private rpc<Value>(method: string, ...params: unknown[]): Promise<Value> {
    const request = this.reader.request as unknown as (call: { method: string; params: unknown[] }) => Promise<Value>;
    return request({ method, params });
  }
}
