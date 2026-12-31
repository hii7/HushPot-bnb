import { part, type Stage } from "./scene";

const HIDDEN = { attr: { "stroke-dashoffset": 0.24 } };
const PASSED = { "stroke-dashoffset": -1.02 };
const TRAVEL = 0.9;
const STAGGER = 0.18;
const FIRST_ARRIVAL = 0.7;

function revealPicture({ gsap, section, roomy }: Stage, panel: HTMLElement) {
  const reach = roomy ? 90 : 0;
  const drop = roomy ? 0 : 40;
  gsap
    .timeline({ scrollTrigger: { trigger: panel, start: "top 72%" } })
    .from(part(section, "holding"), { x: -reach, y: drop, autoAlpha: 0, duration: 1, ease: "expo.out", stagger: 0.1 })
    .from(section.querySelectorAll('[data-part="edge"]'), { attr: { "stroke-dashoffset": 1 }, duration: 0.7, ease: "power2.inOut", stagger: 0.07 }, 0.4)
    .from(part(section, "station"), { scale: 0.4, autoAlpha: 0, duration: 1.1, ease: "expo.out" }, 0.5)
    .from(part(section, "hub"), { scale: 0.4, rotation: -40, autoAlpha: 0, duration: 1.3, ease: "expo.out" }, 0.7)
    .from(part(section, "payee"), { x: reach, y: drop, autoAlpha: 0, duration: 1, ease: "expo.out", stagger: 0.1 }, 1);
}

function runPulses({ gsap, section }: Stage, panel: HTMLElement) {
  const inflow = section.querySelectorAll('[data-part="inflow"]');
  const pulses = gsap.timeline({
    delay: 1.6,
    repeat: -1,
    repeatDelay: 0.9,
    scrollTrigger: { trigger: panel, start: "top 72%", end: "bottom top", toggleActions: "play pause resume pause" },
  });
  pulses
    .fromTo(inflow, HIDDEN, { attr: PASSED, duration: TRAVEL, ease: "none", stagger: STAGGER }, 0)
    .fromTo(section.querySelectorAll('[data-part="crossing"]'), HIDDEN, { attr: PASSED, duration: 0.7, ease: "none" }, 1.45)
    .fromTo(section.querySelectorAll('[data-part="outflow"]'), HIDDEN, { attr: PASSED, duration: TRAVEL, ease: "none", stagger: 0.12 }, 2.05);
  inflow.forEach((_, index) => {
    const at = FIRST_ARRIVAL + index * STAGGER;
    pulses.to(part(section, "badge"), { scale: 1.05, duration: STAGGER / 2, repeat: 1, yoyo: true, ease: "sine.inOut" }, at);
  });
  pulses.to(part(section, "halo"), { opacity: 0.6, duration: 0.45, repeat: 1, yoyo: true, ease: "sine.inOut" }, FIRST_ARRIVAL);
}

export function arrivalsScene(stage: Stage): void {
  const [panel] = part(stage.section, "panel");
  if (!panel) return;
  revealPicture(stage, panel);
  if (stage.roomy) runPulses(stage, panel);
}
