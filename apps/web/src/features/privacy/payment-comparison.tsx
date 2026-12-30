import { LockKeyIcon } from "@phosphor-icons/react/ssr";
import { NavyBackdrop } from "@/shared/brand/navy-backdrop";
import { ExplorerCard } from "./explorer-card";
import { OwnerCard } from "./owner-card";

export function PaymentComparison() {
  return (
    <section
      aria-labelledby="one-payment"
      className="relative isolate overflow-hidden rounded-panel p-5 pt-8 shadow-float sm:p-10 lg:p-12"
    >
      <NavyBackdrop />
      <h2 id="one-payment" className="max-w-md text-title text-balance text-white">
        The same payment, seen by the public and by you
      </h2>
      <div className="mt-8 grid items-center gap-5 lg:mt-10 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:gap-0">
        <ExplorerCard />
        <span
          aria-hidden="true"
          className="grid size-14 place-items-center justify-self-center rounded-full bg-seal text-paper shadow-float ring-4 ring-white/70 lg:mx-9"
        >
          <LockKeyIcon size={24} />
        </span>
        <OwnerCard />
      </div>
    </section>
  );
}
