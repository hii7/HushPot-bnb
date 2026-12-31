import type { Address } from "@hushpot/domain";
import type { Result } from "./result";

export type EarnStage = "proving" | "sending";

export type EarnStatus = "empty" | "in-review" | "earning";

export type EarnFailure = "offline" | "below-minimum" | "insufficient-balance" | "unavailable";

export type EarnPosition = {
  status: EarnStatus;
  wallet: Address;
  available: bigint;
  deposited: bigint;
  worth: bigint;
};

export const MINIMUM_EARN_DEPOSIT = 11_000_000n;

export interface PrivateEarn {
  read(): Promise<Result<EarnPosition, EarnFailure>>;
  deposit(amount: bigint, onStage: (stage: EarnStage) => void): Promise<Result<EarnPosition, EarnFailure>>;
  withdraw(recipient: Address, onStage: (stage: EarnStage) => void): Promise<Result<bigint, EarnFailure>>;
}

export interface EarnSimulation {
  passReview(): Promise<Result<EarnPosition, EarnFailure>>;
  skipDays(days: number): Promise<Result<EarnPosition, EarnFailure>>;
  newWallet(): Address;
}
