import { isPublishable, openFlow, reviewDraft, type Address, type FlowDraft } from "@hushpot/domain";
import type { Clock, FlowNameBook, FlowWriter, FundFailure, PublishedFlow, PublishStage } from "./ports";
import { fail, type Result } from "./result";

type Dependencies = { flows: FlowWriter; names: FlowNameBook; clock: Clock };

export type PublishFailure = FundFailure | "invalid-draft";

export function makePublishFlow({ flows, names, clock }: Dependencies) {
  return async (
    owner: Address,
    draft: FlowDraft,
    approveFirstRun: boolean,
    onStage: (stage: PublishStage) => void,
  ): Promise<Result<PublishedFlow, PublishFailure>> => {
    if (!draft.agent || !isPublishable(reviewDraft(draft))) return fail("invalid-draft");

    const flow = openFlow(draft, { owner, agent: draft.agent, createdAt: clock.now() });
    const published = await flows.publish(flow, approveFirstRun, onStage);
    if (published.ok) names.save(published.value.flowId, { name: flow.name, labels: flow.steps.map((step) => step.label) });
    return published;
  };
}

export function makeRehearseFlow({ flows, clock }: Pick<Dependencies, "flows" | "clock">) {
  return async (owner: Address, draft: FlowDraft): Promise<Result<bigint, PublishFailure>> => {
    if (!draft.agent || !isPublishable(reviewDraft(draft))) return fail("invalid-draft");
    return flows.rehearse(openFlow(draft, { owner, agent: draft.agent, createdAt: clock.now() }));
  };
}
