import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { arrivalsScene } from "./arrivals-scene";
import { canvasScene } from "./canvas-scene";
import { checksScene } from "./checks-scene";
import { closingScene } from "./closing-scene";
import { footerScene } from "./footer-scene";
import { guaranteesScene } from "./guarantees-scene";
import { revealHeadings } from "./headings";
import { heroScene } from "./hero-scene";
import { orbitsScene } from "./orbits-scene";
import type { Scene } from "./scene";
import { stackScene } from "./stack-scene";
import { stepsScene } from "./steps-scene";
import { trackWires } from "./wires";

gsap.registerPlugin(ScrollTrigger, SplitText);

const SCENES: Record<string, Scene> = {
  arrivals: arrivalsScene,
  hero: heroScene,
  stack: stackScene,
  canvas: canvasScene,
  checks: checksScene,
  orbits: orbitsScene,
  steps: stepsScene,
  guarantees: guaranteesScene,
  closing: closingScene,
  footer: footerScene,
};

const CONDITIONS = {
  moving: "(prefers-reduced-motion: no-preference)",
  roomy: "(min-width: 64rem) and (min-height: 45rem)",
};

export function choreograph(root: HTMLElement): () => void {
  const media = gsap.matchMedia(root);
  media.add(CONDITIONS, ({ conditions }) => {
    if (!conditions?.moving) {
      trackWires(root)();
      return;
    }
    for (const section of root.querySelectorAll<HTMLElement>("[data-scene]")) {
      SCENES[section.dataset.scene ?? ""]?.({ gsap, section, roomy: Boolean(conditions.roomy) });
    }
    revealHeadings(root);
  });
  return () => media.revert();
}
