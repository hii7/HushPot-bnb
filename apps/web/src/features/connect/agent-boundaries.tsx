import { ProhibitIcon } from "@phosphor-icons/react/ssr";

const FORBIDDEN = ["Add a recipient", "Change a limit", "Approve a run", "Withdraw money"] as const;

export function AgentBoundaries() {
  return (
    <section aria-labelledby="agent-never" className="mt-5 rounded-panel bg-slab p-6 pt-7 text-white sm:p-8">
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-2 pb-6">
        <h2 id="agent-never" className="text-title">
          It can never
        </h2>
        <p className="text-sm text-pretty text-white/80">
          There is no tool for these, and the contract refuses them from the agent wallet.
        </p>
      </div>
      <ul className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        {FORBIDDEN.map((action) => (
          <li key={action} className="flex min-h-16 items-center gap-3 rounded-panel bg-white/10 px-4 text-base">
            <ProhibitIcon size={20} aria-hidden="true" className="shrink-0" />
            {action}
          </li>
        ))}
      </ul>
    </section>
  );
}
