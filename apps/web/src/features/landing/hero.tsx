import Image from "next/image";
import { ButtonLink } from "@/shared/ui/button";
import { CanvasCity } from "./canvas-city";
import { HeroPanes } from "./hero-panes";
import bubble from "./images/bubble.webp";

export function Hero() {
  return (
    <section
      data-scene="hero"
      aria-label="Introduction"
      className="relative h-[calc(var(--bubble)*0.98)] bg-linear-to-b from-cream from-62% to-coal to-62% [--bubble:clamp(54rem,110vw,112rem)]"
    >
      <div data-part="sky" className="absolute top-[calc(var(--bubble)*-0.035)] left-1/2 size-(--bubble) -translate-x-1/2">
        <div data-part="bubble" className="absolute inset-0">
          <Image src={bubble} alt="" fill sizes="110vw" loading="eager" fetchPriority="high" className="animate-bubble" />
        </div>
        <CanvasCity />
        <HeroPanes />
      </div>
      <div className="page-width relative flex h-full flex-col items-center text-center">
        <div data-part="opening" className="grid justify-items-center gap-5 pt-[calc(var(--bubble)*0.265)] text-white">
          <h1 className="landing-display max-w-[12em] animate-focus">Private Stablecoin Orchestration Strategies</h1>
          <p className="max-w-[25em] animate-focus text-lead text-balance [animation-delay:120ms]">
            Let AI run your payroll without ever seeing a salary.
          </p>
          <ButtonLink href="/flows/new" className="animate-focus [animation-delay:220ms]">Create a flow</ButtonLink>
        </div>
        <p
          data-part="promise"
          className="mt-auto mb-[calc(var(--bubble)*0.13)] max-w-[25em] text-[#111214] text-[clamp(1.1875rem,1.9vw,1.75rem)] leading-[1.18] tracking-[-0.03em] text-balance"
        >
          Pay, swap and earn in one private strategy that nobody else can read before it runs. Hand your AI agent one MCP
          URL. It starts the run, but it cannot change a wallet or read an amount you locked.
        </p>
      </div>
    </section>
  );
}
