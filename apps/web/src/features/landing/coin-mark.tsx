import Image, { type StaticImageData } from "next/image";

export function CoinMark({ logo, inset = false }: { logo: StaticImageData; inset?: boolean }) {
  const size = inset ? 24 : 32;
  return (
    <span className="grid size-8 shrink-0 place-items-center overflow-hidden rounded-full bg-white ring-1 ring-ink/8">
      <Image src={logo} alt="" width={size} height={size} unoptimized />
    </span>
  );
}
