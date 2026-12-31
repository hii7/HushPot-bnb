import { STEP_TRAITS, type StepKind } from "@hushpot/domain";
import clsx from "clsx";
import { StepLogo } from "@/shared/brand/brand-logo";
import { STEP_BRANDS } from "@/shared/brand/brands";
import { ButtonLink } from "@/shared/ui/button";

const KINDS: readonly StepKind[] = ["pay", "swap", "yield"];

export function NextStep() {
  return (
    <section
      aria-labelledby="next-step"
      className="mt-5 grid items-center gap-6 rounded-panel bg-paper p-6 shadow-node ring-1 ring-ink/5 sm:p-7 lg:grid-cols-[1fr_auto_auto] lg:gap-10"
    >
      <div className="grid gap-1">
        <h2 id="next-step" className="text-xl tracking-[-0.04em]">
          Put your private USDC to work
        </h2>
        <p className="text-sm text-slate">Fund a flow with it. Your agent runs the steps, you approve each run.</p>
      </div>
      <ul className="flex flex-wrap gap-2">
        {KINDS.map((kind) => (
          <li
            key={kind}
            className={clsx("flex items-center gap-2 rounded-full py-1.5 pr-4 pl-1.5 text-sm", STEP_BRANDS[kind].surface)}
          >
            <StepLogo kind={kind} size={28} />
            {STEP_TRAITS[kind].title}
          </li>
        ))}
      </ul>
      <ButtonLink href="/flows/new" className="justify-self-start">
        Create a flow
      </ButtonLink>
    </section>
  );
}
