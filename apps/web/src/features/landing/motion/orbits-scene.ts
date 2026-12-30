import { part, type Stage } from "./scene";

export function orbitsScene({ gsap, section, roomy }: Stage): void {
  const [panel] = part(section, "panel");
  gsap.from(panel ?? [], {
    scale: 0.82,
    y: 120,
    borderRadius: 120,
    ease: "none",
    scrollTrigger: { trigger: section, start: "top bottom", end: "top 15%", scrub: 0.6 },
  });
  gsap.from(part(section, "ring"), {
    scale: 0,
    transformOrigin: "50% 50%",
    duration: 1.8,
    ease: "expo.out",
    stagger: 0.14,
    scrollTrigger: { trigger: panel, start: "top 72%" },
  });

  for (const [index, viewer] of part(section, "viewer").entries()) {
    const arriving = gsap.timeline({
      delay: roomy ? 0.35 + index * 0.13 : 0,
      scrollTrigger: { trigger: roomy ? panel : viewer, start: roomy ? "top 72%" : "top 90%" },
    });
    arriving
      .from(viewer, {
        x: roomy && panel ? panel.offsetWidth / 2 - viewer.offsetLeft - viewer.offsetWidth / 2 : 0,
        y: roomy && panel ? panel.offsetHeight / 2 - viewer.offsetTop - viewer.offsetHeight / 2 : 50,
        scale: 0.2,
        rotation: -50,
        autoAlpha: 0,
        duration: 1.5,
        ease: "expo.out",
      })
      .from(part(viewer, "chip"), { scale: 0, autoAlpha: 0, duration: 0.6, ease: "back.out(2.2)", stagger: 0.12 }, "-=0.85");
  }

  if (!roomy) return;
  gsap.to(part(section, "viewer"), {
    yPercent: (index: number) => (index % 2 ? 34 : -34),
    ease: "none",
    scrollTrigger: { trigger: section, start: "top top", end: "bottom top", scrub: 1 },
  });
}
