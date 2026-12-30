import clsx from "clsx";
import Image from "next/image";
import type { StepKind } from "@hushpot/domain";
import { LogoMark } from "@/shared/ui/logo";
import { BRANDS, STEP_BRANDS, type BrandName } from "./brands";

type BrandLogoProps = { name: BrandName | "hushpot"; size?: number; named?: boolean; className?: string };

export function BrandLogo({ name, size = 28, named = false, className }: BrandLogoProps) {
  const frame = clsx(
    "inline-grid shrink-0 place-items-center overflow-hidden rounded-full bg-white ring-1 ring-ink/8",
    className,
  );
  if (name === "hushpot") {
    return (
      <span className={clsx(frame, "text-[#111214]")} style={{ width: size, height: size }} role={named ? "img" : undefined} aria-label={named ? "HushPot" : undefined}>
        <LogoMark className="size-[68%]" />
      </span>
    );
  }
  const { label, logo, fillsFrame } = BRANDS[name];
  const inner = Math.round(size * (fillsFrame ? 1 : 0.62));
  return (
    <span className={frame} style={{ width: size, height: size }}>
      <Image src={logo} alt={named ? label : ""} width={inner} height={inner} unoptimized />
    </span>
  );
}

export function StepLogo({ kind, ...props }: { kind: StepKind } & Omit<BrandLogoProps, "name">) {
  return <BrandLogo name={STEP_BRANDS[kind].brand} {...props} />;
}
