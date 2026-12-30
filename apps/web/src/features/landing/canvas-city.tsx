import Image from "next/image";
import city from "./images/canvas-city.webp";

export function CanvasCity() {
  return (
    <div data-part="city" className="absolute inset-0">
      <Image src={city} alt="" fill sizes="110vw" className="animate-city" />
    </div>
  );
}
