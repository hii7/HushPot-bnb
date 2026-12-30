import type { Address } from "@hushpot/domain";
import type { BalanceReader, Balances, BalanceWriter } from "./ports";
import { fail, succeed, type Result } from "./result";

type Dependencies = { balances: BalanceReader & BalanceWriter };

export const FAUCET_AMOUNT = 10_000_000_000n;

export function makeClaimTestFunds({ balances }: Dependencies) {
  return async (account: Address): Promise<Balances> => {
    const current = await balances.read(account);
    const next = { ...current, publicUsdc: current.publicUsdc + FAUCET_AMOUNT };
    await balances.write(account, next);
    return next;
  };
}

export function makeMakePrivate({ balances }: Dependencies) {
  return async (account: Address, amount: bigint): Promise<Result<Balances, "insufficient-balance">> => {
    const current = await balances.read(account);
    if (amount <= 0n || current.publicUsdc < amount) return fail("insufficient-balance");
    const next = {
      publicUsdc: current.publicUsdc - amount,
      privateUsdc: current.privateUsdc + amount,
    };
    await balances.write(account, next);
    return succeed(next);
  };
}
