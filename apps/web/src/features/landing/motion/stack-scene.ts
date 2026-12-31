import { ScrollTrigger } from "gsap/ScrollTrigger";
import { part, type Stage } from "./scene";

const LOOP_SECONDS = 64;
const CRUISE = 1;
const TOP_BOOST = 7;

export function stackScene({ gsap, section }: Stage): void {
  const loops = part(section, "track").map((track, row) => {
    const [from, to] = row % 2 === 0 ? [0, -50] : [-50, 0];
    return gsap.fromTo(track, { xPercent: from }, { xPercent: to, duration: LOOP_SECONDS, ease: "none", repeat: -1 });
  });
  const pace = { speed: CRUISE };
  let resting = CRUISE;
  const reach = gsap.quickTo(pace, "speed", {
    duration: 0.8,
    ease: "power3.out",
    onUpdate: () => loops.forEach((loop) => loop.timeScale(pace.speed)),
  });
  const settle = gsap.delayedCall(0.12, () => reach(resting));

  ScrollTrigger.create({
    trigger: section,
    start: "top bottom",
    end: "bottom top",
    onToggle: ({ isActive }) => loops.forEach((loop) => loop.paused(!isActive)),
    onUpdate: (scroll) => {
      reach(CRUISE + Math.min(Math.abs(scroll.getVelocity()) / 350, TOP_BOOST));
      settle.restart(true);
    },
  });

  const listening = new AbortController();
  const rest = (speed: number) => () => {
    resting = speed;
    reach(speed);
  };
  section.addEventListener("pointerenter", rest(0), { signal: listening.signal });
  section.addEventListener("pointerleave", rest(CRUISE), { signal: listening.signal });
  gsap.context(() => () => listening.abort());
}
