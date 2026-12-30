import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";

export function revealHeadings(root: HTMLElement): void {
  for (const heading of root.querySelectorAll<HTMLElement>('[data-part="heading"]')) {
    SplitText.create(heading, {
      type: "words",
      aria: "none",
      autoSplit: true,
      onSplit: ({ words }) =>
        gsap.from(words, {
          yPercent: 70,
          rotation: 5,
          autoAlpha: 0,
          filter: "blur(10px)",
          duration: 1.1,
          ease: "expo.out",
          stagger: 0.08,
          clearProps: "filter",
          scrollTrigger: { trigger: heading, start: "top 88%" },
        }),
    });
  }
  for (const text of root.querySelectorAll<HTMLElement>('[data-part="lead"]')) {
    gsap.from(text, {
      y: 28,
      autoAlpha: 0,
      duration: 1,
      delay: 0.25,
      ease: "power3.out",
      scrollTrigger: { trigger: text, start: "top 92%" },
    });
  }
}
