import { part, type Stage } from "./scene";

export function closingScene({ gsap, section }: Stage): void {
  const dots = section.querySelectorAll('[data-part="dots"] path');
  gsap.from(dots, {
    attr: { "stroke-width": 0 },
    ease: "none",
    scrollTrigger: { trigger: section, start: "top 85%", end: "center 55%", scrub: 0.8 },
  });
  gsap.from(part(section, "dots"), {
    yPercent: 14,
    ease: "none",
    scrollTrigger: { trigger: section, start: "top bottom", end: "bottom top", scrub: 1 },
  });
  gsap.from(part(section, "action"), {
    y: 40,
    scale: 0.8,
    autoAlpha: 0,
    duration: 0.9,
    delay: 0.35,
    ease: "back.out(1.8)",
    scrollTrigger: { trigger: section, start: "top 45%" },
  });
}
