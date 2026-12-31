import { isPublishable, openFlow, reviewDraft, type Address, type FlowDraft } from "@hushpot/domain";
import type { Clock, FlowFailure, FlowNameBook, FlowWriter, FundFailure } from "./ports";
import { fail, succeed, type Result } from "./result";

type Dependencies = { flows: FlowWriter; names: FlowNameBook; clock: Clock };

export type PublishFailure = FlowFailure | "invalid-draft";

export type PublishedFlow = { flowId: number; funding: Result<null, FundFailure> };

export type PublishStage = "encrypting" | "creating" | "funding";

export function makePublishFlow({ flows, names, clock }: Dependencies) {
  return async (
    owner: Address,
    draft: FlowDraft,
    onStage: (stage: PublishStage) => void,
  ): Promise<Result<PublishedFlow, PublishFailure>> => {
    if (!draft.agent || !isPublishable(reviewDraft(draft))) return fail("invalid-draft");

    onStage("encrypting");
    const flow = openFlow(draft, { owner, agent: draft.agent, createdAt: clock.now() });
    const created = await flows.create(flow, () => onStage("creating"));
    if (!created.ok) return created;

    const flowId = created.value;
    names.save(flowId, { name: flow.name, labels: flow.steps.map((step) => step.label) });
    onStage("funding");
    return succeed({ flowId, funding: await flows.fund(flowId, draft.pot) });
  };
}

export function makeRehearseFlow({ flows, clock }: Pick<Dependencies, "flows" | "clock">) {
  return async (owner: Address, draft: FlowDraft): Promise<Result<bigint, PublishFailure>> => {
    if (!draft.agent || !isPublishable(reviewDraft(draft))) return fail("invalid-draft");
    return flows.rehearse(openFlow(draft, { owner, agent: draft.agent, createdAt: clock.now() }));
  };
}
