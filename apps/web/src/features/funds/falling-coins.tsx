"use client";

import { motion } from "motion/react";
import { TokenLogo } from "@/shared/brand/token-logo";

const COINS = [
  { size: 34, className: "top-3 right-20 -rotate-12", fall: -70 },
  { size: 48, className: "top-11 right-7 rotate-12", fall: -110 },
  { size: 58, className: "right-12 -bottom-5 -rotate-6", fall: -150 },
  { size: 40, className: "-right-2 bottom-1 rotate-[24deg]", fall: -170 },
] as const;

export function FallingCoins({ drop }: { drop: number }) {
  return (
    <div aria-hidden="true" className="absolute inset-0">
      {COINS.map((coin, index) => (
        <motion.span
          key={`${drop}-${coin.size}`}
          className={`absolute ${coin.className}`}
          initial={drop > 0 ? { y: coin.fall, opacity: 0 } : false}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: "spring", duration: 0.7, bounce: 0.35, delay: (COINS.length - index) * 0.06 }}
        >
          <TokenLogo token="USDC" size={coin.size} />
        </motion.span>
      ))}
    </div>
  );
}
