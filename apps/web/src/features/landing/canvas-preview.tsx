import Image from "next/image";
import { ButtonLink } from "@/shared/ui/button";
import { CanvasEdges } from "./canvas-edges";
import { CANVAS_NODES, CanvasNodeCard } from "./canvas-nodes";
import bubble from "./images/bubble.webp";
import { SectionHeading } from "./section-heading";

export function CanvasPreview() {
  return (
    <section id="canvas" data-scene="canvas" className="overflow-x-clip bg-coal pt-20 lg:pt-0">
      <div data-part="frame" className="page-width lg:flex lg:min-h-dvh lg:flex-col lg:justify-center lg:py-6">
        <SectionHeading title="Draw it once, let the agent run it" onDark>
          Every flow lives on one canvas. Amounts stay sealed, and the finished flow becomes one MCP URL.
        </SectionHeading>
        <div
          data-part="board"
          className="relative mt-12 overflow-hidden rounded-3xl border border-white/12 bg-[#101011] lg:mx-auto lg:mt-8 lg:aspect-[1000/540] lg:w-[clamp(60rem,calc((100dvh-15rem)*1.85),100%)]"
        >
          <Image
            data-part="horizon"
            src={bubble}
            alt=""
            sizes="110vw"
            className="absolute top-[62%] left-1/2 w-[112%] max-w-none -translate-x-1/2 opacity-80 max-lg:top-[78%] max-lg:w-[220%]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(rgb(255_255_255/0.16)_1px,transparent_1.2px)] bg-size-[26px_26px]"
          />
          <CanvasEdges />
          <ol aria-label="Sample flow" className="relative mx-auto grid max-w-sm px-5 pt-8 lg:static lg:max-w-none lg:p-0">
            {CANVAS_NODES.map((node) => (
              <li
                key={node.id}
                data-part="node"
                className="not-last:after:mx-auto not-last:after:block not-last:after:h-6 not-last:after:w-px not-last:after:bg-white/45 lg:absolute lg:w-[16%] lg:after:hidden!"
                style={{ left: `${node.left}%`, top: `${node.top}%` }}
              >
                <CanvasNodeCard {...node} />
              </li>
            ))}
          </ol>
          <div
            data-part="launch"
            className="relative flex justify-center py-8 lg:absolute lg:inset-x-0 lg:bottom-0"
          >
            <ButtonLink href="/flows/new" size="lg" className="bg-white! text-[#111214]! hover:bg-white/88!">
              Open the canvas
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
