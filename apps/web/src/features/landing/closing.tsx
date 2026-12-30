import { ButtonLink } from "@/shared/ui/button";
import { DotMatrix } from "./dot-matrix";
import { POT_FIELD } from "./dot-shapes";

export function Closing() {
  return (
    <section data-scene="closing" aria-label="Get started" className="relative mt-24 grid min-h-[34rem] place-items-center overflow-hidden lg:mt-36 lg:min-h-[46rem]">
      <DotMatrix
        rows={POT_FIELD}
        className="absolute top-1/2 left-1/2 w-[max(36rem,94vw)] max-w-[86rem] -translate-1/2 text-ink/9"
      />
      <div className="page-width relative grid justify-items-center gap-6 text-center">
        <h2 data-part="heading" className="landing-display max-w-[8em] lg:text-[6.25rem]">Give your agent a private pot</h2>
        <div data-part="action" className="grid justify-items-center gap-6">
        <ButtonLink href="/flows/new" variant="accent" size="lg">
          Create a flow
        </ButtonLink>
        <p className="text-sm text-ink/70">Free to try with test money on BSC testnet.</p>
        </div>
      </div>
    </section>
  );
}
