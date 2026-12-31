import { CalculatorIcon, CrownSimpleIcon, GlobeSimpleIcon, RobotIcon, UserIcon } from "@phosphor-icons/react/ssr";
import type { Icon } from "@phosphor-icons/react";
import clsx from "clsx";
import Image from "next/image";
import bubble from "./images/bubble.webp";
import { OutlineTag } from "./outline-tag";

type OrbitViewer = { name: string; chips: readonly [string, string]; Icon: Icon; place: string; hue: string };

const VIEWERS: readonly OrbitViewer[] = [
  { name: "Owner", chips: ["The whole strategy", "Every amount"], Icon: CrownSimpleIcon, place: "lg:top-[5%] lg:left-[66%]", hue: "" },
  { name: "Agent", chips: ["The steps it runs", "No salaries"], Icon: RobotIcon, place: "lg:top-[21%] lg:left-[9%]", hue: "hue-rotate-60" },
  { name: "Accountant", chips: ["What was paid", "No caps"], Icon: CalculatorIcon, place: "lg:top-[41%] lg:left-[83%]", hue: "hue-rotate-90" },
  { name: "Recipient", chips: ["Their own pay", "No one else’s"], Icon: UserIcon, place: "lg:top-[74%] lg:left-[38%]", hue: "hue-rotate-30" },
  { name: "Public", chips: ["Sealed until a run", "No amounts after"], Icon: GlobeSimpleIcon, place: "lg:top-[66%] lg:left-[12%]", hue: "-hue-rotate-30" },
];

const ORBITS = [212, 320, 428, 536] as const;

const PLANETS = [
  { orbit: 212, angle: -126 },
  { orbit: 212, angle: 47 },
  { orbit: 320, angle: 152 },
  { orbit: 428, angle: -28 },
  { orbit: 428, angle: 34 },
  { orbit: 428, angle: -140 },
] as const;

function OrbitLines() {
  return (
    <svg
      viewBox="-500 -320 1000 640"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className="absolute inset-0 size-full max-lg:hidden"
      fill="none"
    >
      {ORBITS.map((radius) => (
        <circle key={radius} data-part="ring" r={radius} className="stroke-field" strokeWidth="1.6" strokeLinecap="round" strokeDasharray="0 6.6" />
      ))}
      <g className="animate-orbit fill-line" style={{ transformBox: "view-box", transformOrigin: "50% 50%" }}>
        {PLANETS.map(({ orbit, angle }) => (
          <circle key={`${orbit}${angle}`} r="18" transform={`rotate(${angle}) translate(${orbit})`} />
        ))}
      </g>
    </svg>
  );
}

function ViewerPortrait({ name, chips, Icon, place, hue }: OrbitViewer) {
  return (
    <li data-part="viewer" className={clsx("grid w-fit justify-items-center gap-2 sm:max-lg:last:col-span-2 lg:absolute", place)}>
      <span className="relative size-28">
        <Image src={bubble} alt="" sizes="10rem" className={clsx("size-full scale-106", hue)} />
        <Icon size={40} weight="light" aria-hidden="true" className="absolute inset-0 m-auto text-white" />
        <span data-part="chip" className="absolute top-3 right-[70%] rounded-md bg-paper px-2.5 py-1 text-xs whitespace-nowrap shadow-node">{chips[0]}</span>
        <span data-part="chip" className="absolute bottom-1.5 left-[62%] rounded-md bg-paper px-2.5 py-1 text-xs whitespace-nowrap shadow-node">{chips[1]}</span>
      </span>
      <span className="text-sm">{name}</span>
    </li>
  );
}

export function ViewerOrbits() {
  return (
    <section id="privacy" data-scene="orbits" className="px-4 pt-6 sm:px-6 lg:px-12 lg:pt-16">
      <div data-part="panel" className="relative mx-auto max-w-[90rem] overflow-hidden rounded-3xl bg-stone py-16 lg:grid lg:aspect-[1000/640] lg:place-items-center lg:py-0">
        <OrbitLines />
        <div className="relative mx-auto grid max-w-[24rem] justify-items-center gap-4 px-6 text-center lg:max-w-[26rem]">
          <OutlineTag>Who sees what</OutlineTag>
          <h2 data-part="heading" className="landing-headline">Everyone sees only their part</h2>
          <p data-part="lead" className="text-lead text-balance text-ink/70">Your strategy is sealed until its first run. Then BNB Chain shows the wallets and the time, but not what you paid.</p>
        </div>
        <ul className="relative mt-14 grid justify-items-center gap-9 sm:grid-cols-2 lg:contents">
          {VIEWERS.map((viewer) => (
            <ViewerPortrait key={viewer.name} {...viewer} />
          ))}
        </ul>
      </div>
    </section>
  );
}
