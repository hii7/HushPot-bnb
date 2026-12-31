import { STEP_TRAITS, type AmountRule, type Step } from "./step";

export type Viewer = "public" | "agent" | "recipient" | "accountant" | "owner";

export type PrivateField =
  | "strategy"
  | "addresses"
  | "timing"
  | "wrap-amount"
  | "fixed-amount"
  | "capped-amount"
  | "step-cap"
  | "pot"
  | "unpaid-step";

export type Access = "visible" | "own-only" | "hidden";

export const VIEWERS: readonly Viewer[] = ["public", "agent", "recipient", "accountant", "owner"];

const EVERYONE: Record<Viewer, Access> = {
  public: "visible",
  agent: "visible",
  recipient: "visible",
  accountant: "visible",
  owner: "visible",
};

const PAYMENT: Record<Viewer, Access> = {
  public: "hidden",
  agent: "hidden",
  recipient: "own-only",
  accountant: "visible",
  owner: "visible",
};

const BEFORE_A_RUN: Record<Viewer, Access> = {
  public: "hidden",
  agent: "visible",
  recipient: "hidden",
  accountant: "hidden",
  owner: "visible",
};

const OWNER_ONLY: Record<Viewer, Access> = {
  public: "hidden",
  agent: "hidden",
  recipient: "hidden",
  accountant: "hidden",
  owner: "visible",
};

export const VISIBILITY: Record<PrivateField, Record<Viewer, Access>> = {
  strategy: BEFORE_A_RUN,
  addresses: EVERYONE,
  timing: EVERYONE,
  "wrap-amount": EVERYONE,
  "fixed-amount": PAYMENT,
  "capped-amount": { ...PAYMENT, agent: "visible" },
  "step-cap": OWNER_ONLY,
  pot: OWNER_ONLY,
  "unpaid-step": PAYMENT,
};

export function accessFor(viewer: Viewer, field: PrivateField): Access {
  return VISIBILITY[field][viewer];
}

export const REQUESTED_FIELD: Record<AmountRule, PrivateField> = {
  fixed: "fixed-amount",
  capped: "capped-amount",
};

type StepExposure = Pick<Step, "kind" | "rule">;

export function settlesInPublic({ kind }: Pick<Step, "kind">): boolean {
  return STEP_TRAITS[kind].settlement === "external";
}

export function accessToRequested(viewer: Viewer, step: StepExposure): Access {
  return settlesInPublic(step) ? "visible" : accessFor(viewer, REQUESTED_FIELD[step.rule]);
}

export function accessToPaid(viewer: Viewer, step: Pick<Step, "kind">): Access {
  return settlesInPublic(step) ? "visible" : accessFor(viewer, "unpaid-step");
}
