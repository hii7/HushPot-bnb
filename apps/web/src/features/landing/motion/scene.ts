import type { gsap as Gsap } from "gsap";

export type Stage = { gsap: typeof Gsap; section: HTMLElement; roomy: boolean };

export type Scene = (stage: Stage) => void;

export function part(section: HTMLElement, name: string): HTMLElement[] {
  return [...section.querySelectorAll<HTMLElement>(`[data-part="${name}"]`)];
}
