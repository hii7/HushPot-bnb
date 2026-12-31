import type { RunFailure, WalletFailure } from "@hushpot/application";
import { BaseError, ContractFunctionRevertedError, InsufficientFundsError, UserRejectedRequestError } from "viem";

const CONTRACT_FAILURES: Record<string, RunFailure> = {
  FlowNotFound: "not-found",
  NotOwner: "not-owner",
  NotAllowed: "not-owner",
  Revoked: "revoked",
  Expired: "expired",
  TooEarly: "too-early",
  NeedsApproval: "needs-approval",
  WrongRecipient: "wrong-recipient",
  WrongAmountCount: "missing-amount",
};

const REJECTED_CODE = 4001;
const TOGETHER_DECLINED_CODES: ReadonlySet<number | undefined> = new Set([4200, 5700, 5710, 5740, 5750]);

function chainOf(error: unknown): unknown[] {
  const links: unknown[] = [];
  for (let link = error; link && links.length < 12; link = (link as { cause?: unknown }).cause) links.push(link);
  return links;
}

export function declinedTogether(error: unknown): boolean {
  return chainOf(error).some((link) => TOGETHER_DECLINED_CODES.has((link as { code?: number }).code));
}

export function readWalletFailure(error: unknown): WalletFailure {
  const links = chainOf(error);
  if (links.some((link) => link instanceof UserRejectedRequestError || (link as { code?: number }).code === REJECTED_CODE)) {
    return "rejected";
  }
  if (links.some((link) => link instanceof InsufficientFundsError)) return "no-gas";
  if (links.some((link) => link instanceof Error && link.name === "SigningRejectedError")) return "rejected";
  console.warn("HushPot could not finish a request", error);
  return "unavailable";
}

export function readContractFailure(error: unknown): RunFailure {
  const revert = error instanceof BaseError && error.walk((link) => link instanceof ContractFunctionRevertedError);
  const name = revert instanceof ContractFunctionRevertedError ? revert.data?.errorName : undefined;
  return (name && CONTRACT_FAILURES[name]) || readWalletFailure(error);
}
