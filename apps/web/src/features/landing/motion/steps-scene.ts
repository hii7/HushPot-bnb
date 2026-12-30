import { part, type Stage } from "./scene";

export function stepsScene({ gsap, section }: Stage): void {
  const [deck] = part(section, "deck");
  const entering = gsap.timeline({ scrollTrigger: { trigger: deck, start: "top 80%" } });
  entering
    .from(deck ?? [], { y: 180, rotationX: -28, scale: 0.8, autoAlpha: 0, transformPerspective: 1200, duration: 1.5, ease: "expo.out" })
    .from(
      section.querySelectorAll('[data-part="dots"] path'),
      { attr: { "stroke-width": 0 }, duration: 1, ease: "back.out(2)", stagger: 0.1 },
      0.5,
    )
    .from(part(section, "control"), { scale: 0, duration: 0.7, ease: "back.out(2)", stagger: 0.1 }, 0.8);
}
