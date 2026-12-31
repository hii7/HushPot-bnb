import type { BridgeToken } from "@hushpot/application";
import Image from "next/image";
import logos from "./coin-logos.json";

const TOKEN_LOGOS: Partial<Record<string, string>> = logos.tokens;
const CHAIN_LOGOS: Partial<Record<string, string>> = logos.chains;

function Coin({ file, size }: { file: string; size: number }) {
  return <Image src={`/coins/${file}`} alt="" width={size} height={size} unoptimized className="size-full" />;
}

export function CoinLogo({ token, size = 22 }: { token: BridgeToken; size?: number }) {
  const logo = TOKEN_LOGOS[token.symbol.toUpperCase()];
  const chain = CHAIN_LOGOS[token.chain];
  const badge = Math.round(size * 0.5);
  return (
    <span aria-hidden="true" className="relative inline-block shrink-0" style={{ width: size, height: size }}>
      <span className="grid size-full place-items-center overflow-hidden rounded-full bg-mist text-xs leading-none text-slate ring-1 ring-line-strong">
        {logo ? <Coin file={logo} size={size} /> : token.symbol.replace(/[^a-z0-9]/gi, "").charAt(0).toUpperCase()}
      </span>
      {chain && (
        <span
          className="absolute -right-0.5 -bottom-0.5 overflow-hidden rounded-full ring-2 ring-paper"
          style={{ width: badge, height: badge }}
        >
          <Coin file={chain} size={badge} />
        </span>
      )}
    </span>
  );
}
