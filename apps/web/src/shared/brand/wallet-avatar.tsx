import clsx from "clsx";
import type { Address } from "@hushpot/domain";

const PALETTE = [
  ["#ffd98a", "#7a4a00"],
  ["#b9e7d2", "#0f5b3a"],
  ["#c5d5ff", "#1f3fae"],
  ["#ffc9b8", "#8c2f16"],
  ["#bfe9f5", "#0c5a70"],
  ["#e3dcc8", "#57492a"],
] as const;

const CELLS = [0, 1, 2, 3, 4] as const;

function readHash(address: string): number[] {
  return [...address.slice(2).toLowerCase()].map((digit) => Number.parseInt(digit, 16) || 0);
}

function Identicon({ hash }: { hash: readonly number[] }) {
  return (
    <svg viewBox="0 0 5 5" shapeRendering="crispEdges" fill="currentColor" className="size-[58%]">
      {CELLS.flatMap((row) =>
        CELLS.filter((column) => (hash[row * 3 + Math.min(column, 4 - column)] ?? 0) % 2 === 0).map((column) => (
          <rect key={`${row}-${column}`} x={column} y={row} width="1" height="1" />
        )),
      )}
    </svg>
  );
}

type WalletAvatarProps = { address: Address; name?: string; size?: number; className?: string };

export function WalletAvatar({ address, name, size = 32, className }: WalletAvatarProps) {
  const hash = readHash(address);
  const [background, foreground] = PALETTE[hash.reduce((sum, digit) => sum + digit, 0) % PALETTE.length] ?? PALETTE[0];
  const initial = name?.trim().charAt(0).toUpperCase();
  return (
    <span
      aria-hidden="true"
      className={clsx("inline-grid shrink-0 place-items-center overflow-hidden rounded-full leading-none", className)}
      style={{ width: size, height: size, backgroundColor: background, color: foreground, fontSize: size * 0.46 }}
    >
      {initial || <Identicon hash={hash} />}
    </span>
  );
}
