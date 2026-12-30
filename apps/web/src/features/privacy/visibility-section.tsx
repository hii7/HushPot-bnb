import { VisibilityByViewer } from "./visibility-by-viewer";
import { VisibilityTable } from "./visibility-table";

export function VisibilitySection() {
  return (
    <section
      aria-labelledby="who-sees-what"
      className="mt-5 rounded-panel bg-paper p-5 pt-7 shadow-node ring-1 ring-ink/5 sm:p-8 lg:p-10"
    >
      <div className="grid gap-2 pb-6">
        <h2 id="who-sees-what" className="text-title">
          Who can see what
        </h2>
        <p className="max-w-xl text-base text-pretty text-slate">Blue is encrypted for that viewer, peach is open to them. Pale blue opens only for their own payment.</p>
      </div>
      <div className="hidden md:block">
        <VisibilityTable />
      </div>
      <div className="md:hidden">
        <VisibilityByViewer />
      </div>
    </section>
  );
}
