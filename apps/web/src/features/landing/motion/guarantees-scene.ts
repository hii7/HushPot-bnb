import { part, type Stage } from "./scene";

export function guaranteesScene({ gsap, section, roomy }: Stage): void {
  part(section, "card").forEach((card, index) => {
    const side = index % 2 ? 1 : -1;
    gsap.from(card, {
      x: roomy ? side * 220 : 0,
      y: 130,
      rotation: roomy ? side * 9 : side * 3,
      scale: 0.86,
      autoAlpha: 0,
      ease: "power2.out",
      scrollTrigger: { trigger: card, start: "top 105%", end: "top 55%", scrub: 0.8 },
    });
  });
}
