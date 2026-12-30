import clsx from "clsx";
import Image, { type StaticImageData } from "next/image";
import deepCoin from "./images/coin-deep.webp";
import midCoin from "./images/coin-mid.webp";
import paleCoin from "./images/coin-pale.webp";
import potFront from "./images/pot-front.webp";
import pot from "./images/pot.webp";

const COINS: readonly { id: string; image: StaticImageData; place: string }[] = [
  { id: "small-left", image: deepCoin, place: "top-[31%] left-[12%] w-[11%]" },
  { id: "left", image: midCoin, place: "top-[8%] left-[20%] w-[27%]" },
  { id: "right", image: paleCoin, place: "top-[1%] left-[48%] w-[32%]" },
  { id: "small-right", image: deepCoin, place: "top-[26%] left-[77%] w-[14%]" },
  { id: "landing", image: paleCoin, place: "top-[34%] left-[38%] w-[25%]" },
];

export function PotStage({ className }: { className: string }) {
  return (
    <div data-part="pot" className={clsx("aspect-[1400/1300]", className)}>
      <Image
        src={pot}
        alt="A blue pot collecting coins marked with the HushPot seal"
        sizes="(min-width: 64rem) 42rem, 90vw"
        className="absolute inset-0 size-full"
      />
      {COINS.map(({ id, image, place }) => (
        <span key={id} data-part="coin" className={clsx("absolute", place)}>
          <Image src={image} alt="" sizes="14rem" className="w-full" />
        </span>
      ))}
      <Image src={potFront} alt="" sizes="(min-width: 64rem) 42rem, 90vw" className="absolute inset-0 size-full" />
    </div>
  );
}
