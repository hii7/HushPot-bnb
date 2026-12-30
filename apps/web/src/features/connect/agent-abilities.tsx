import { EyeIcon, ListChecksIcon, PlayIcon } from "@phosphor-icons/react/ssr";
import clsx from "clsx";

const TOOLS = [
  { name: "preview", effect: "Shows the steps and recipients. Moves nothing.", icon: EyeIcon },
  { name: "run", effect: "Runs the flow once, after you approve.", icon: PlayIcon },
  { name: "status", effect: "Shows how far a run is, with a link to your receipt.", icon: ListChecksIcon },
] as const;

export function AgentAbilities({ className }: { className?: string }) {
  return (
    <section aria-labelledby="agent-can" className={clsx("rounded-panel bg-bridge p-6 pt-7 sm:p-8", className)}>
      <h2 id="agent-can" className="pb-6 text-title">
        The agent can
      </h2>
      <dl className="grid gap-4">
        {TOOLS.map(({ name, effect, icon: ToolIcon }) => (
          <div key={name} className="grid grid-cols-[2.75rem_1fr] items-center gap-x-3.5">
            <dt className="contents">
              <span aria-hidden="true" className="row-span-2 grid size-11 place-items-center rounded-full bg-paper">
                <ToolIcon size={20} />
              </span>
              <span className="font-mono text-sm">{name}</span>
            </dt>
            <dd className="col-start-2 text-sm">{effect}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
