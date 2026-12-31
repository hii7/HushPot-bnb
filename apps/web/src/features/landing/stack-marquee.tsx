import { BrandLogo } from "@/shared/brand/brand-logo";
import { AGENT_BRANDS, BRANDS, type BrandName } from "@/shared/brand/brands";

type Row = { label: string; brands: readonly BrandName[] };

const ROWS: readonly Row[] = [
  { label: "Built with", brands: ["zama", "bnb", "privacy-pools", "near", "usdc", "pancakeswap"] },
  { label: "Works with", brands: ["mcp", ...AGENT_BRANDS] },
];

const COPIES = ["first", "second", "third", "fourth"];

function SealedDivider() {
  return (
    <svg viewBox="0 0 26 24" className="h-5 w-auto shrink-0" stroke="#8ea8ff" strokeWidth="2" strokeLinecap="round">
      <path d="M2 9v6M7.5 5v14M13 8v8M18.5 2v20M24 9v6" />
    </svg>
  );
}

function Track({ brands }: Pick<Row, "brands">) {
  return (
    <div data-part="track" className="flex w-max">
      {COPIES.map((copy) => (
        <div key={copy} className="flex shrink-0 items-center gap-10 pr-10 lg:gap-14 lg:pr-14">
          {brands.map((name) => (
            <span key={name} className="flex items-center gap-10 lg:gap-14">
              <span className="flex items-center gap-4 text-[clamp(1.5rem,2.7vw,2.5rem)] leading-none tracking-[-0.045em] whitespace-nowrap text-white">
                <BrandLogo name={name} size={44} />
                <span className="cap-box">{BRANDS[name].label}</span>
              </span>
              <SealedDivider />
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

export function StackMarquee() {
  return (
    <section data-scene="stack" aria-label="Technology" className="overflow-x-clip bg-coal pt-6 pb-20 lg:pb-16">
      <dl className="sr-only">
        {ROWS.map(({ label, brands }) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{brands.map((name) => BRANDS[name].label).join(", ")}</dd>
          </div>
        ))}
      </dl>
      <div aria-hidden="true" className="grid gap-9 mask-x-from-88% mask-x-to-100% lg:gap-11">
        {ROWS.map(({ label, brands }) => (
          <Track key={label} brands={brands} />
        ))}
      </div>
    </section>
  );
}
