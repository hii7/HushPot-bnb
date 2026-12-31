import assert from "node:assert/strict";
import type { EarnPosition, Result } from "@hushpot/application";
import { PrivacyPoolsEarn } from "../src/private-earn/index";

const RPC_URL = process.env.SIMULATED_MAINNET_RPC ?? "http://127.0.0.1:8556";
const DEPOSIT = 100_000_000n;
const CENT = 10_000n;
const ignoreStage = () => undefined;

function memoryStorage(): Storage {
  const items = new Map<string, string>();
  return {
    getItem: (key: string) => items.get(key) ?? null,
    setItem: (key: string, value: string) => void items.set(key, value),
  } as Storage;
}

function unwrap<Value>(result: Result<Value, string>): Value {
  if (!result.ok) assert.fail(result.error);
  return result.value;
}

function assertStatus(position: EarnPosition, status: EarnPosition["status"]) {
  assert.equal(position.status, status);
  console.log("PASS", status);
}

const storage = memoryStorage();
const earn = new PrivacyPoolsEarn(RPC_URL, storage);

assertStatus(unwrap(await earn.read()), "empty");
assert.deepEqual(await earn.deposit(1n, ignoreStage), { ok: false, error: "below-minimum" });
assert.deepEqual(await earn.deposit(DEPOSIT * 100n, ignoreStage), { ok: false, error: "insufficient-balance" });

assertStatus(unwrap(await earn.deposit(DEPOSIT, ignoreStage)), "in-review");
assert.deepEqual(await earn.withdraw(earn.newWallet(), ignoreStage), { ok: false, error: "unavailable" });

assertStatus(unwrap(await earn.passReview()), "earning");
const { worth } = unwrap(await earn.skipDays(30));
assert.ok(worth > DEPOSIT, `expected yield, got ${worth}`);

const reopened = new PrivacyPoolsEarn(RPC_URL, storage);
const received = unwrap(await reopened.withdraw(reopened.newWallet(), ignoreStage));
assert.ok(received > DEPOSIT && received - worth < CENT, `received ${received} for ${worth}`);
assertStatus(unwrap(await reopened.read()), "empty");
assert.deepEqual(await new PrivacyPoolsEarn("http://127.0.0.1:9", storage).read(), { ok: false, error: "offline" });
console.log("PASS withdrawal includes the yield");
process.exit(0);
