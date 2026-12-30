import Image from "next/image";
import { TOKENS, type TokenSymbol } from "@hushpot/domain";
import { BRANDS, TOKEN_BRANDS } from "./brands";

export function TokenLogo({ token, size = 18 }: { token: TokenSymbol; size?: number }) {
  const { logo } = BRANDS[TOKEN_BRANDS[token]];
  const badge = Math.max(8, Math.round(size * 0.5));
  return (
    <span aria-hidden="true" className="relative inline-block shrink-0" style={{ width: size, height: size }}>
      <Image src={logo} alt="" width={size} height={size} unoptimized className="rounded-full" />
      {TOKENS[token].confidential && (
        <span
          className="absolute -right-[18%] -bottom-[12%] grid place-items-center rounded-full bg-seal ring-[1.5px] ring-paper"
          style={{ width: badge, height: badge }}
        >
          <svg viewBox="0 0 8 8" className="size-[62%]" stroke="white" strokeWidth="1.3" strokeLinecap="round">
            <path d="M1.6 2.6v2.8M4 1.2v5.6M6.4 2.6v2.8" />
          </svg>
        </span>
      )}
    </span>
  );
}
