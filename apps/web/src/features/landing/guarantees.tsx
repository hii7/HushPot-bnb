import { OutlineTag } from "./outline-tag";

const GUARANTEES = [
  { tag: "Strategy", title: "A plan nobody else can read", text: "Wallets, steps, rules and schedule are encrypted until the first run. Your agent can follow them, but if it changes one, the whole run is cancelled." },
  { tag: "Limits", title: "Caps the agent never learns", text: "A bill above your cap pays 0. Only you, the recipient and your accountant can tell." },
  { tag: "Approval", title: "One approval, one run", text: "You approve in your own wallet each time. The agent cannot approve for you or repeat a run." },
  { tag: "Exit", title: "Your pot, your way out", text: "Revoke a flow whenever you want, then withdraw everything left in its pot." },
] as const;

export function Guarantees() {
  return (
    <section data-scene="guarantees" aria-label="What you control" className="page-width pt-24 lg:pt-36">
      <ul className="mx-auto grid max-w-[68rem] gap-4 md:grid-cols-2 lg:gap-6">
        {GUARANTEES.map(({ tag, title, text }) => (
          <li
            key={tag}
            data-part="card"
            className="flex min-h-72 flex-col rounded-[3rem] p-8 shadow-[inset_0_0_36px_6px_color-mix(in_oklab,var(--color-ink)_9%,transparent)] lg:min-h-84 lg:rounded-[4.5rem] lg:p-12"
          >
            <OutlineTag>{tag}</OutlineTag>
            <h3 className="mt-auto max-w-[12em] pt-10 text-[clamp(1.625rem,2.4vw,2.125rem)] leading-[1.12] tracking-[-0.04em] text-balance">
              {title}
            </h3>
            <p className="mt-4 max-w-[30em] text-pretty text-ink/70">{text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
