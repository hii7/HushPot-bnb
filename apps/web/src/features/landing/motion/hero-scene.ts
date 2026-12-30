import { SplitText } from "gsap/SplitText";
import { part, type Stage } from "./scene";
import { trackWires } from "./wires";

const NEAREST = 5;

function leaveInDepth({ gsap, section }: Stage, panes: HTMLElement[]) {
  const [bubble] = part(section, "bubble");
  const [opening] = part(section, "opening");
  const [city] = part(section, "city");
  const leaving = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: { trigger: section, start: "top top", end: "bottom top", scrub: 0.6 },
  });
  leaving
    .to(opening ?? [], { y: 220, duration: 0.5 }, 0)
    .to(opening ?? [], { autoAlpha: 0, scale: 0.92, duration: 0.2 }, 0.22)
    .to(bubble ?? [], { scale: 1.07, duration: 1 }, 0)
    .to(city ?? [], { yPercent: 7, scale: 1.12, duration: 1 }, 0)
    .to(panes, { y: (index: number) => -90 - ((index * 3) % NEAREST) * 90, duration: 1 }, 0);
}

function followPointer({ gsap, section }: Stage, panes: HTMLElement[]) {
  const movers = panes.map((pane, index) => ({
    depth: 14 + ((index * 3) % NEAREST) * 12,
    x: gsap.quickTo(pane, "x", { duration: 1.1, ease: "power3.out" }),
    turn: gsap.quickTo(pane, "rotation", { duration: 1.4, ease: "power3.out" }),
  }));
  const slideCity = gsap.quickTo(part(section, "city"), "x", { duration: 1.3, ease: "power3.out" });
  const listening = new AbortController();
  section.addEventListener(
    "pointermove",
    ({ clientX }) => {
      const reach = clientX / window.innerWidth - 0.5;
      slideCity(-reach * 24);
      for (const { depth, x, turn } of movers) {
        x(-reach * depth * 2);
        turn(reach * depth * 0.12);
      }
    },
    { signal: listening.signal },
  );
  gsap.context(() => () => listening.abort());
}

function readAlong({ gsap, section }: Stage) {
  const [promise] = part(section, "promise");
  if (!promise) return;
  SplitText.create(promise, {
    type: "words",
    aria: "none",
    autoSplit: true,
    onSplit: ({ words }) =>
      gsap.from(words, {
        opacity: 0.18,
        y: 14,
        stagger: 0.05,
        ease: "none",
        scrollTrigger: { trigger: promise, start: "top 95%", end: "bottom 62%", scrub: 0.5 },
      }),
  });
}

function keepWired({ gsap, section }: Stage) {
  const draw = trackWires(section);
  gsap.ticker.add(draw);
  gsap.context(() => () => gsap.ticker.remove(draw));
  gsap.fromTo(
    part(section, "spark"),
    { attr: { "stroke-dashoffset": 0.14 } },
    { attr: { "stroke-dashoffset": -1.02 }, duration: 1.5, ease: "sine.inOut", stagger: 1.2, repeat: -1, repeatDelay: 1.4 },
  );
}

export function heroScene(stage: Stage): void {
  const panes = part(stage.section, "pane");
  leaveInDepth(stage, panes);
  if (!stage.roomy) return;
  followPointer(stage, panes);
  keepWired(stage);
  readAlong(stage);
}
