import {
  shortenAddress,
  type AmountRule,
  type BridgeStep,
  type PayStep,
  type SealedAmount,
  type SealedStep,
  type StepKind,
  type StepTraits,
  type SwapStep,
  type YieldStep,
} from "@hushpot/domain";

type StepOf<Kind extends StepKind> = {
  pay: PayStep<SealedAmount>;
  swap: SwapStep<SealedAmount>;
  yield: YieldStep<SealedAmount>;
  bridge: BridgeStep<SealedAmount>;
}[Kind];

type StepWords<Kind extends StepKind> = {
  verb: string;
  object: (step: StepOf<Kind>) => string;
  target: (step: StepOf<Kind>) => string;
};

const STEP_WORDS: { [Kind in StepKind]: StepWords<Kind> } = {
  pay: {
    verb: "pay",
    object: (step) => step.label,
    target: (step) => shortenAddress(step.recipient),
  },
  swap: {
    verb: "swap to",
    object: (step) => step.receive,
    target: (step) => `Swap to ${step.receive}`,
  },
  yield: {
    verb: "earn in",
    object: (step) => step.vault,
    target: (step) => `Earn in ${step.vault}`,
  },
  bridge: {
    verb: "bridge to",
    object: (step) => step.chain,
    target: (step) => `Bridge to ${shortenAddress(step.recipient)} on ${step.chain}`,
  },
};

function wordsFor<Kind extends StepKind>(step: StepOf<Kind> & { kind: Kind }): StepWords<Kind> {
  return STEP_WORDS[step.kind];
}

const listFormat = new Intl.ListFormat("en-GB", { type: "conjunction", style: "long" });

export function stepTarget(step: SealedStep): string {
  return wordsFor(step).target(step);
}

export function summariseSteps(steps: readonly SealedStep[]): string {
  const objectsByVerb = new Map<string, string[]>();
  for (const step of steps) {
    const { verb, object } = wordsFor(step);
    objectsByVerb.set(verb, [...(objectsByVerb.get(verb) ?? []), object(step)]);
  }
  const sentence = [...objectsByVerb]
    .map(([verb, objects]) => `${verb} ${listFormat.format(objects)}`)
    .join(", then ");
  return sentence.charAt(0).toUpperCase() + sentence.slice(1);
}

export const AMOUNT_RULES: Record<AmountRule, { rule: string; amount: string }> = {
  fixed: { rule: "Fixed each run, hidden from your agent", amount: "Amount" },
  capped: { rule: "Entered at each run, up to your limit", amount: "Limit" },
};

export const SETTLEMENTS: Record<StepTraits["settlement"], string> = {
  instant: "Settles at once",
  batched: "Settles in a batch, shortly after the run",
  external: "Settles through an outside bridge, signed by you",
};
