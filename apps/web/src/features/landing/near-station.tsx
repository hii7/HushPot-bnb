import { BrandLogo } from "@/shared/brand/brand-logo";

export function NearStation({ place }: { place: string }) {
  return (
    <li data-part="station" className={place}>
      <div className="relative grid justify-items-center gap-3 lg:h-full lg:content-center">
        <span data-part="badge" className="relative grid">
          <span
            data-part="halo"
            aria-hidden="true"
            className="absolute -inset-12 rounded-full bg-[radial-gradient(closest-side,#12a066,transparent)] opacity-35"
          />
          <BrandLogo name="near" size={96} className="relative ring-4 ring-[#12a066]/35!" />
        </span>
        <span className="relative text-base whitespace-nowrap lg:absolute lg:top-[calc(50%+4rem)]">NEAR Intents</span>
      </div>
    </li>
  );
}
