import type { BrandName } from "@/shared/brand/brands";
import { BrandLogo } from "@/shared/brand/brand-logo";
import { NavyBackdrop } from "@/shared/brand/navy-backdrop";
import { clientName } from "./client-setup";
import { AgentMessage, OwnerMessage } from "./conversation-parts";
import { PlanCard } from "./plan-card";
import { RequestCard } from "./request-card";

export function ExampleConversation({ client }: { client: BrandName }) {
  return (
    <section
      aria-labelledby="example-conversation"
      className="relative isolate overflow-hidden rounded-panel p-3 pt-7 shadow-float sm:p-8"
    >
      <NavyBackdrop />
      <h2 id="example-conversation" className="px-3 pb-6 text-title text-white sm:px-0">
        How a payment goes
      </h2>
      <div className="overflow-hidden rounded-panel bg-paper shadow-float">
        <div className="flex items-center gap-2.5 border-b border-line px-4 py-3 text-sm sm:px-5">
          <BrandLogo name={client} size={28} />
          {clientName(client)}
          <span className="ml-auto text-xs text-slate">Example conversation</span>
        </div>
        <ol className="grid gap-6 px-4 py-6 text-base sm:px-5">
          <OwnerMessage>Prepare this month&apos;s team payment. The cable shop invoice is 420.</OwnerMessage>
          <AgentMessage client={client} tool="preview">
            <p>This is the plan. No money has moved. Three amounts are private, so I cannot see them.</p>
            <PlanCard />
            <RequestCard
              title="Your approval is needed"
              detail="Monthly team pay, next run"
              action="Review"
              href="/flows/1"
              surface="bg-pay"
            />
          </AgentMessage>
          <OwnerMessage>Approved. Go ahead.</OwnerMessage>
          <AgentMessage client={client} tool="run">
            <p>The run is done. I cannot see which steps were paid. Your receipt shows every amount.</p>
            <RequestCard
              title="Receipt for you"
              detail="Opens sealed, only you can reveal it"
              action="Open"
              href="/flows/1/runs/1"
              surface="bg-seal-soft"
            />
          </AgentMessage>
        </ol>
      </div>
    </section>
  );
}
