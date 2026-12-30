import type { StepKind } from "@hushpot/domain";
import { STEP_BRANDS } from "@/shared/brand/brands";
import { StepLogo } from "@/shared/brand/brand-logo";
import { ButtonLink } from "@/shared/ui/button";
import { NavyPanel } from "../ui/navy-panel";

const EXAMPLES: readonly { kind: StepKind; words: string }[] = [
  { kind: "pay", words: "Pay your team" },
  { kind: "swap", words: "Swap to private BNB" },
  { kind: "yield", words: "Earn on idle cash" },
  { kind: "bridge", words: "Bridge to another chain" },
];

export function EmptyFlows() {
  return (
    <NavyPanel className="rounded-panel">
      <div className="grid gap-10 p-6 sm:p-12 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-center">
        <div className="grid justify-items-start gap-6">
          <div className="grid max-w-xl gap-3">
            <h2 className="text-headline">Compose your first flow</h2>
            <p className="text-white/90">
              Choose who gets paid, lock the limits, and set money aside in a private pot. Your AI agent can run the
              flow after you approve, and it cannot change the recipients.
            </p>
          </div>
          <ButtonLink href="/flows/new" variant="secondary">
            Start with a blank canvas
          </ButtonLink>
        </div>
        <ul className="grid gap-2.5 text-ink">
          {EXAMPLES.map(({ kind, words }) => (
            <li key={kind} className={`flex items-center gap-3 rounded-panel p-3 ${STEP_BRANDS[kind].surface}`}>
              <StepLogo kind={kind} size={36} />
              {words}
            </li>
          ))}
        </ul>
      </div>
    </NavyPanel>
  );
}
