import { ArrowRightIcon, CornersOutIcon } from "@phosphor-icons/react/ssr";
import clsx from "clsx";
import Image from "next/image";
import coins from "./images/coins.webp";
import lock from "./images/lock.webp";
import { PotStage } from "./pot-stage";
import { SectionHeading } from "./section-heading";

const CHECKS = [
  { event: "Wrong wallet", response: "Cancel the run.", place: "lg:top-[21%] lg:left-[24%]" },
  { event: "Agent key stolen", response: "Wait for the owner.", place: "lg:top-[37%] lg:left-[7%]" },
  { event: "Bill above the cap", response: "Send 0.", place: "lg:top-[27%] lg:right-[17%]" },
  { event: "Second attempt", response: "Ask for approval again.", place: "lg:top-[53%] lg:right-[5%]" },
  { event: "Flow revoked", response: "Block every run.", place: "lg:top-[80%] lg:left-[18%]" },
] as const;

const GRID_ROWS = [90, 170, 250, 330, 410, 490] as const;
const GRID_COLUMNS = [160, 330, 500, 670, 840] as const;

function CurvedGrid() {
  return (
    <svg
      viewBox="0 0 1000 580"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="absolute inset-0 size-full stroke-white/18 mask-radial-from-40% mask-radial-to-75%"
      fill="none"
      strokeWidth="1"
      strokeDasharray="1.5 7"
    >
      {GRID_ROWS.map((y) => (
        <path key={y} d={`M0 ${y} Q500 ${y + (290 - y) * -0.28} 1000 ${y}`} />
      ))}
      {GRID_COLUMNS.map((x) => (
        <path key={x} d={`M${x} 40V540`} />
      ))}
    </svg>
  );
}

function CheckTag({ event, response, place }: (typeof CHECKS)[number]) {
  return (
    <li
      data-part="tag"
      className={clsx(
        "grid gap-1 rounded-xl border border-white/10 bg-coal/70 px-4 py-3 shadow-[0_12px_32px_-8px_rgb(0_0_0/0.6)] backdrop-blur-md sm:max-lg:last:col-span-2 lg:absolute",
        place,
      )}
    >
      <span className="flex items-center gap-2 text-sm text-[#8fadff]">
        <CornersOutIcon size={14} aria-hidden="true" />
        {event}
      </span>
      <span className="flex items-center gap-2 text-white">
        <ArrowRightIcon size={15} className="text-white/50" aria-hidden="true" />
        {response}
      </span>
    </li>
  );
}

export function ContractChecks() {
  return (
    <section id="checks" data-scene="checks" className="bg-coal pt-20 pb-24 lg:pt-28 lg:pb-32">
      <div className="page-width">
        <SectionHeading title="What if the agent gets it wrong?" onDark>
          The contract checks every run before money moves, so a fooled agent still cannot pay a stranger.
        </SectionHeading>
        <div data-part="stage" className="relative mt-12 overflow-hidden rounded-3xl border border-white/6 lg:mt-16 lg:aspect-[1000/580]">
          <CurvedGrid />
          <Image
            src={lock}
            alt=""
            data-part="photo"
            sizes="15rem"
            className="absolute top-[46%] left-[13%] w-[14%] rounded-xl max-lg:hidden"
          />
          <Image
            src={coins}
            alt=""
            data-part="photo"
            sizes="22rem"
            className="absolute right-[10%] bottom-[14%] w-[22%] rounded-xl max-lg:hidden"
          />
          <PotStage className="relative mx-auto my-6 w-[92%] max-w-md lg:absolute lg:inset-y-10 lg:left-1/2 lg:my-0 lg:w-auto lg:max-w-none lg:-translate-x-1/2" />
          <ul className="grid gap-2 p-4 sm:grid-cols-2 lg:contents">
            {CHECKS.map((check) => (
              <CheckTag key={check.event} {...check} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
