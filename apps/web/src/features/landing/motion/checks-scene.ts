import { part, type Stage } from "./scene";

const MOUTH = { x: 0.51, y: 0.68 };

function dropInto(pot: HTMLElement) {
  return {
    x: (_: number, coin: HTMLElement) => pot.offsetWidth * MOUTH.x - coin.offsetLeft - coin.offsetWidth / 2,
    y: (_: number, coin: HTMLElement) => pot.offsetHeight * MOUTH.y - coin.offsetTop - coin.offsetHeight / 2,
  };
}

function fillPot({ gsap, section, roomy }: Stage, pot: HTMLElement) {
  const [frame] = part(section, "stage");
  const coins = part(section, "coin");
  const tags = part(section, "tag");
  const photos = part(section, "photo");
  const target = dropInto(pot);

  const story = gsap.timeline({
    defaults: { ease: "power2.inOut" },
    scrollTrigger: roomy
      ? { trigger: frame, start: "center center", end: "+=130%", pin: true, scrub: 0.7, invalidateOnRefresh: true }
      : { trigger: pot, start: "top 45%", end: "bottom 25%", scrub: 0.7, invalidateOnRefresh: true },
  });

  coins.toReversed().forEach((coin, index) => {
    const at = index * 0.8;
    const spin = index % 2 ? -200 : 160;
    story
      .to(coin, { x: target.x, duration: 1, ease: "sine.inOut" }, at)
      .to(coin, { y: target.y, duration: 1, ease: "back.in(1.6)" }, at)
      .to(coin, { rotation: spin, rotationY: 360, scale: 0.8, duration: 1, ease: "power1.in" }, at)
      .to(pot, { scaleY: 0.965, scaleX: 1.02, duration: 0.12, ease: "power2.out" }, at + 0.95)
      .to(pot, { scaleY: 1, scaleX: 1, duration: 0.35, ease: "elastic.out(1, 0.5)" }, at + 1.07)
      .set(coin, { autoAlpha: 0 }, at + 1.05);
  });

  if (!roomy) return;
  story
    .from(tags, { autoAlpha: 0, scale: 0.7, y: 40, stagger: 0.8, duration: 0.6, ease: "back.out(1.8)" }, 0.2)
    .from(photos, { clipPath: "inset(100% 0% 0% 0% round 12px)", y: 60, stagger: 1.2, duration: 0.9 }, 0.5);
}

export function checksScene(stage: Stage): void {
  const { gsap, section, roomy } = stage;
  const [pot] = part(section, "pot");
  if (!pot) return;
  gsap.set(pot, { transformOrigin: "50% 100%" });
  gsap.from(part(section, "stage"), {
    scale: 0.86,
    autoAlpha: 0,
    ease: "none",
    scrollTrigger: { trigger: section, start: "top 60%", end: "top 5%", scrub: 0.6 },
  });
  fillPot(stage, pot);
  if (roomy) return;
  for (const tag of part(section, "tag")) {
    gsap.from(tag, {
      x: -40,
      autoAlpha: 0,
      duration: 0.8,
      ease: "power3.out",
      scrollTrigger: { trigger: tag, start: "top 92%" },
    });
  }
}
