import { BrandLogo } from "@/shared/brand/brand-logo";
import { AGENT_BRANDS } from "@/shared/brand/brands";

export function ConnectionHero() {
  return (
    <span aria-hidden="true" className="flex items-center gap-1.5">
      <BrandLogo name="mcp" size={52} className="ring-4! ring-white/25!" />
      <svg width="56" height="4" viewBox="0 0 56 4" fill="none" className="max-sm:w-8">
        <path d="M2 2h52" stroke="white" strokeWidth="2" strokeLinecap="round" className="animate-flow-dash" />
      </svg>
      <span className="flex">
        {AGENT_BRANDS.map((brand, index) => (
          <BrandLogo
            key={brand}
            name={brand}
            size={40}
            className={index > 0 ? "-ml-2 ring-2! ring-seal-deep/60!" : "ring-2! ring-seal-deep/60!"}
          />
        ))}
      </span>
    </span>
  );
}
