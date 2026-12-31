import type { ReactNode } from "react";
import { BrandLogo } from "@/shared/brand/brand-logo";
import { BRANDS, type BrandName } from "@/shared/brand/brands";
import { NodeFrame, NodePlate, Port } from "../nodes/node-frame";

const RESULT_COLOR = "#5aa9ff";

type TileFaceProps = {
  logo: ReactNode;
  title: string;
  takes: string;
  yields: string;
  privacy: BrandName;
  accent: string;
};

export function TileFace({ logo, title, takes, yields, privacy, accent }: TileFaceProps) {
  return (
    <NodeFrame
      glow={{ color: accent, blend: RESULT_COLOR, from: "top", contained: true }}
      alwaysLit
      logo={logo}
      title={title}
      selected={false}
      progress="idle"
    >
      <span className="flex h-8 items-center justify-between px-0.5 min-[900px]:[@media(max-height:959px)]:h-5 min-[900px]:[@media(max-height:899px)]:hidden">
        <span className="max-[1180px]:min-[900px]:hidden">
          <Port color={accent} label={takes} />
        </span>
        <Port color={RESULT_COLOR} label={yields} trailing />
      </span>
      <NodePlate>
        <BrandLogo name={privacy} size={18} />
        <span className="truncate text-ink">{BRANDS[privacy].label}</span>
      </NodePlate>
    </NodeFrame>
  );
}
