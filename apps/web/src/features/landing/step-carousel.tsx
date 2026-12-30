"use client";

import { CaretLeftIcon, CaretRightIcon } from "@phosphor-icons/react";
import { motion } from "motion/react";
import { useState } from "react";
import { BrandLogo } from "@/shared/brand/brand-logo";
import { glide } from "@/shared/motion/transitions";
import { DotMatrix } from "./dot-matrix";
import { SectionHeading } from "./section-heading";
import { STEP_CARDS, type StepCard } from "./step-cards";

const COUNT = STEP_CARDS.length;
const HALF = Math.floor(COUNT / 2);

const SLOTS = [
  { x: "0%", rotateY: 0, scale: 1, opacity: 1 },
  { x: "104%", rotateY: 32, scale: 0.94, opacity: 0.6 },
  { x: "178%", rotateY: 58, scale: 0.86, opacity: 0.28 },
] as const;

function offsetFrom(active: number, index: number): number {
  return ((index - active + HALF + COUNT) % COUNT) - HALF;
}

function placeCard(offset: number) {
  const slot = SLOTS[Math.abs(offset)] ?? SLOTS[2];
  return offset < 0 ? { ...slot, x: `-${slot.x}`, rotateY: -slot.rotateY } : slot;
}

function Card({ card, offset }: { card: StepCard; offset: number }) {
  return (
    <motion.li
      aria-hidden={offset !== 0}
      className="absolute inset-y-0 left-1/2 -ml-36 flex w-72 flex-col items-center rounded-3xl bg-stone px-7 pt-14 pb-8 text-center lg:-ml-44 lg:w-88 lg:px-9"
      style={{ transformPerspective: 1100, zIndex: HALF - Math.abs(offset) }}
      initial={false}
      animate={placeCard(offset)}
      transition={glide}
    >
      <DotMatrix rows={card.dots} className="h-14 text-seal" />
      <h3 className="mt-auto font-serif text-[2.75rem] leading-none tracking-[-0.03em]">{card.title}</h3>
      <p className="mt-4 min-h-24 text-pretty text-ink/70">{card.text}</p>
      <span className="mt-4 flex items-center gap-2 text-sm">
        <BrandLogo name={card.brand} size={24} />
        {card.route}
      </span>
    </motion.li>
  );
}

export function StepCarousel() {
  const [active, setActive] = useState(0);
  const move = (by: number) => setActive((current) => (current + by + COUNT) % COUNT);
  const buttonClass =
    "grid size-11 place-items-center rounded-full border border-field transition-colors hover:border-ink hover:bg-ink hover:text-paper";

  return (
    <section id="steps" data-scene="steps" className="overflow-hidden pt-24 lg:pt-36" aria-label="Steps">
      <SectionHeading title="Build the flow step by step" className="px-5">
        Join payments, swaps, deposits and bridges on one canvas, then connect the agent that runs them.
      </SectionHeading>
      <ul data-part="deck" aria-live="polite" className="relative mt-12 h-[27rem]">
        {STEP_CARDS.map((card, index) => (
          <Card key={card.title} card={card} offset={offsetFrom(active, index)} />
        ))}
      </ul>
      <div className="mt-8 flex justify-center gap-3">
        <button type="button" data-part="control" aria-label="Previous step" className={buttonClass} onClick={() => move(-1)}>
          <CaretLeftIcon size={18} />
        </button>
        <button type="button" data-part="control" aria-label="Next step" className={buttonClass} onClick={() => move(1)}>
          <CaretRightIcon size={18} />
        </button>
      </div>
    </section>
  );
}
