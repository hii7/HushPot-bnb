import { part, type Stage } from "./scene";

export function footerScene({ gsap, section }: Stage): void {
  const entering = gsap.timeline({ scrollTrigger: { trigger: section, start: "top 88%" } });
  entering
    .from(section.querySelectorAll('[data-part="dots"] path'), { attr: { "stroke-width": 0 }, duration: 1, ease: "back.out(2)" })
    .from(part(section, "wordmark"), { x: -36, autoAlpha: 0, duration: 1, ease: "expo.out" }, 0.1)
    .from(part(section, "column"), { y: 44, autoAlpha: 0, duration: 0.9, ease: "power3.out", stagger: 0.1 }, 0.1);
}
