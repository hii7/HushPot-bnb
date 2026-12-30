import { part, type Stage } from "./scene";

const STRIDE = 1;
const ALL_VISIBLE = 0.86;

function createRun({ gsap, section, roomy }: Stage): gsap.core.Timeline {
  const run = gsap.timeline({ paused: true, repeat: -1, repeatDelay: 1.1 });
  part(section, "glow").forEach((glow, index) => {
    run.to(
      glow,
      { opacity: roomy ? 0.75 : 0.3, scale: 1.12, duration: 0.35, repeat: 1, yoyo: true, ease: "sine.inOut" },
      index * 0.75,
    );
  });
  section.querySelectorAll('[data-part="pulse"]').forEach((pulse, index) => {
    run.fromTo(
      pulse,
      { attr: { "stroke-dashoffset": 0.24 } },
      { attr: { "stroke-dashoffset": -1.02 }, duration: 0.7, ease: "sine.inOut" },
      index * 0.75 + 0.25,
    );
  });
  return run;
}

function approach({ gsap }: Stage, board: HTMLElement, frame: HTMLElement) {
  gsap.from(board, {
    rotationX: 34,
    scale: 0.86,
    transformPerspective: 1400,
    transformOrigin: "50% 100%",
    ease: "none",
    scrollTrigger: { trigger: frame, start: "top 80%", end: "top top", scrub: 0.4 },
  });
}

function holdUntilDrawn(stage: Stage, frame: HTMLElement) {
  const { gsap, section } = stage;
  const run = createRun(stage);
  const drawing = gsap.timeline({
    defaults: { ease: "power2.out" },
    scrollTrigger: {
      trigger: frame,
      start: "top top",
      end: "+=170%",
      pin: true,
      scrub: 0.5,
      onUpdate: ({ progress }) => {
        if (progress >= ALL_VISIBLE) run.play();
        else run.pause(0);
      },
    },
  });
  drawing
    .from(part(section, "node"), { autoAlpha: 0, scale: 0.5, y: 70, duration: 0.8, ease: "back.out(1.7)", stagger: STRIDE }, 0)
    .fromTo(
      section.querySelectorAll('[data-part="edge"]'),
      { attr: { "stroke-dashoffset": 1 } },
      { attr: { "stroke-dashoffset": 0 }, duration: 0.7, ease: "none", stagger: STRIDE },
      0.55,
    )
    .from(part(section, "horizon"), { yPercent: 32, rotation: -16, duration: 4.6, ease: "none" }, 0)
    .from(part(section, "launch"), { y: 60, autoAlpha: 0, duration: 0.6 }, 4.3)
    .to({}, { duration: 1.2 });
}

function revealOneByOne(stage: Stage, board: HTMLElement) {
  const { gsap, section } = stage;
  for (const node of part(section, "node")) {
    gsap.from(node, {
      autoAlpha: 0,
      scale: 0.8,
      y: 50,
      duration: 0.8,
      ease: "back.out(1.6)",
      scrollTrigger: { trigger: node, start: "top 90%" },
    });
  }
  const run = createRun(stage);
  gsap.to(board, {
    duration: 0.1,
    scrollTrigger: { trigger: board, start: "top 60%", end: "bottom top", onToggle: ({ isActive }) => run.paused(!isActive) },
  });
}

export function canvasScene(stage: Stage): void {
  const [board] = part(stage.section, "board");
  const [frame] = part(stage.section, "frame");
  if (!board || !frame) return;
  if (!stage.roomy) {
    revealOneByOne(stage, board);
    return;
  }
  approach(stage, board, frame);
  holdUntilDrawn(stage, frame);
}
