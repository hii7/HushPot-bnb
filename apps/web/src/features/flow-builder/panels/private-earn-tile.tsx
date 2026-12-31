import Link from "next/link";
import { BrandLogo } from "@/shared/brand/brand-logo";
import { TileFace } from "./tile-face";

export function PrivateEarnTile() {
  return (
    <Link
      href="/funds#private-earn"
      title="Aave yield on a simulated mainnet"
      className="block rounded-[0.875rem] transition-shadow duration-200 hover:shadow-float"
    >
      <TileFace
        logo={<BrandLogo name="usdt" size={20} />}
        title="Private Earn"
        takes="USDT"
        yields="Aave"
        privacy="privacy-pools"
        accent="#26a17b"
      />
    </Link>
  );
}
