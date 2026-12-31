import type { AmountOpener, FlowReader, RunReader } from "@hushpot/application";
import { findRunBlock, isSealedFlow, nextRunAt, STEP_TRAITS, type Flow, type RunBlock, type StepProgress } from "@hushpot/domain";
import type { Deployment } from "../deployments";
import { stepTarget } from "../flow-mapper";
import type { RunEncoder, UnsignedRun } from "./run-encoder";
import { checkRun, type RunClaim } from "./run-request";

const RECENT_RUNS = 5;
const IN_PROGRESS: readonly StepProgress[] = ["queued", "settling"];

export const WRONG_URL = "This URL does not open a flow. Copy the full URL again from the HushPot app.";

export type Answer<Value> = { ok: true; value: Value } | { ok: false; problem: string };

export class FlowAgent {
  constructor(
    private readonly flowId: number,
    private readonly origin: string,
    private readonly deployment: Deployment,
    private readonly chain: Omit<FlowReader & RunReader, keyof AmountOpener>,
    private readonly encoder: RunEncoder,
    private readonly now: () => number = Date.now,
  ) {}

  async preview(): Promise<Answer<object>> {
    return this.withFlow(async (flow) => ({
      ok: true,
      value: {
        flow: flow.id,
        network: this.deployment.chainName,
        agentWallet: flow.agent,
        steps: flow.steps.map((step, index) => ({
          step: index + 1,
          kind: STEP_TRAITS[step.kind].title,
          recipient: stepTarget(step, this.deployment),
          amount: step.rule === "fixed" ? "private, set by the owner" : "you enter it",
          youEnterTheAmount: step.rule === "capped",
        })),
        approvedForNextRun: flow.approved,
        nextPossibleRun: this.time(nextRunAt(flow)),
        endsAt: this.time(flow.expiresAt),
        canRunNow: findRunBlock(flow, this.now()) === null,
        blockedBecause: this.explain(flow),
      },
    }));
  }

  async run(claim: RunClaim): Promise<Answer<{ transaction: UnsignedRun; next: string }>> {
    return this.withFlow(async (flow) => {
      const blocked = this.explain(flow);
      if (blocked) return { ok: false, problem: blocked };
      const checked = checkRun(flow, claim, this.deployment);
      if ("problem" in checked) return { ok: false, problem: checked.problem };
      const transaction = await this.encoder.encode(flow, checked.amounts);
      return {
        ok: true,
        value: {
          transaction,
          next: "Nothing has been sent yet. Pass this transaction unchanged to the sign_and_send tool of the local HushPot signer, which holds the agent wallet.",
        },
      };
    });
  }

  async status(): Promise<Answer<object>> {
    return this.withFlow(async (flow) => {
      const runs = await this.chain.listByFlow(flow);
      return {
        ok: true,
        value: {
          flow: flow.id,
          approvedForNextRun: flow.approved,
          totalRuns: runs.length,
          latestRuns: runs.slice(0, RECENT_RUNS).map((run) => ({
            run: run.id,
            startedAt: this.time(run.startedAt),
            startedBy: run.startedBy,
            steps: run.results.map(({ progress }, index) => ({
              step: index + 1,
              progress: IN_PROGRESS.includes(progress) ? "in progress" : "finished",
            })),
            receiptForTheOwner: `${this.origin}/flows/${flow.id}/runs/${run.id}`,
          })),
          note: "Finished means processed. It does not say how much was paid. Only the owner and the accountant can open amounts.",
        },
      };
    });
  }

  private async withFlow<Value>(use: (flow: Flow) => Promise<Answer<Value>>): Promise<Answer<Value>> {
    const flow = await this.chain.find(this.flowId, null);
    return flow && !isSealedFlow(flow) ? use(flow) : { ok: false, problem: WRONG_URL };
  }

  private explain(flow: Flow): string | null {
    const block = findRunBlock(flow, this.now());
    if (!block) return null;
    const reasons: Record<RunBlock, string> = {
      revoked: "The owner revoked this flow. It cannot run again.",
      expired: `This flow ended on ${this.time(flow.expiresAt)}. The owner has to publish a new one.`,
      "too-early": `This flow already ran in this period. It can run again from ${this.time(nextRunAt(flow))}.`,
      "needs-approval": `The owner has to approve the next run first. Give them this link: ${this.origin}/flows/${flow.id}`,
    };
    return reasons[block];
  }

  private time(milliseconds: number): string {
    return new Date(milliseconds).toISOString();
  }
}
