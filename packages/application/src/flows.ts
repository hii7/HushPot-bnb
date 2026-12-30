import {
  isPublishable,
  openFlow,
  reviewDraft,
  type Address,
  type Flow,
  type FlowDraft,
} from "@hushpot/domain";
import type { BalanceReader, BalanceWriter, Clock, FlowReader, FlowWriter } from "./ports";
import { fail, succeed, type Result } from "./result";

type Funding = { balances: BalanceReader & BalanceWriter };
type FlowAccess = { flows: FlowReader & FlowWriter };

export type PublishFailure = "invalid-draft" | "insufficient-balance";
export type FlowFailure = "not-found" | "revoked";
export type FundFailure = FlowFailure | "insufficient-balance";

export function makePublishFlow({ flows, balances, clock }: FlowAccess & Funding & { clock: Clock }) {
  return async (owner: Address, draft: FlowDraft): Promise<Result<Flow, PublishFailure>> => {
    if (!draft.agent || !isPublishable(reviewDraft(draft))) return fail("invalid-draft");
    const wallet = await balances.read(owner);
    if (wallet.privateUsdc < draft.pot) return fail("insufficient-balance");

    const flow = await flows.create(openFlow(draft, { owner, agent: draft.agent, createdAt: clock.now() }));
    await balances.write(owner, { ...wallet, privateUsdc: wallet.privateUsdc - draft.pot });
    return succeed(flow);
  };
}

export function makeFundFlow({ flows, balances }: FlowAccess & Funding) {
  return async (flowId: number, amount: bigint): Promise<Result<Flow, FundFailure>> => {
    const flow = await flows.find(flowId);
    if (!flow) return fail("not-found");
    if (flow.revoked) return fail("revoked");
    const wallet = await balances.read(flow.owner);
    if (amount <= 0n || wallet.privateUsdc < amount) return fail("insufficient-balance");

    const funded = { ...flow, pot: flow.pot + amount };
    await balances.write(flow.owner, { ...wallet, privateUsdc: wallet.privateUsdc - amount });
    await flows.update(funded);
    return succeed(funded);
  };
}

export function makeWithdrawPot({ flows, balances }: FlowAccess & Funding) {
  return async (flowId: number): Promise<Result<Flow, "not-found">> => {
    const flow = await flows.find(flowId);
    if (!flow) return fail("not-found");
    const wallet = await balances.read(flow.owner);
    const emptied = { ...flow, pot: 0n };
    await flows.update(emptied);
    await balances.write(flow.owner, { ...wallet, privateUsdc: wallet.privateUsdc + flow.pot });
    return succeed(emptied);
  };
}

export function makeApproveNextRun({ flows }: FlowAccess) {
  return async (flowId: number): Promise<Result<Flow, FlowFailure>> => {
    const flow = await flows.find(flowId);
    if (!flow) return fail("not-found");
    if (flow.revoked) return fail("revoked");
    const approved = { ...flow, approved: true };
    await flows.update(approved);
    return succeed(approved);
  };
}

export function makeRevokeFlow({ flows }: FlowAccess) {
  return async (flowId: number): Promise<Result<Flow, "not-found">> => {
    const flow = await flows.find(flowId);
    if (!flow) return fail("not-found");
    const revoked = { ...flow, revoked: true, approved: false };
    await flows.update(revoked);
    return succeed(revoked);
  };
}
