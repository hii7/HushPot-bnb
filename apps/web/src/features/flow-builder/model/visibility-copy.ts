import { accessFor, VIEWERS, type FlowDraft, type PrivateField, type Viewer } from "@hushpot/domain";

const VIEWER_NAMES: Record<Viewer, string> = {
  public: "anyone",
  owner: "you",
  accountant: "your accountant",
  agent: "your agent",
  recipient: "the recipient",
};

const SPOKEN_ORDER: readonly Viewer[] = ["owner", "accountant", "agent", "recipient"];

const listFormat = new Intl.ListFormat("en", { type: "conjunction" });

function sentence(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

export function describeViewers(field: PrivateField, { accountant }: Pick<FlowDraft, "accountant">): string {
  if (VIEWERS.every((viewer) => accessFor(viewer, field) === "visible")) return "Everyone";
  const names = SPOKEN_ORDER.filter((viewer) => accessFor(viewer, field) !== "hidden")
    .filter((viewer) => viewer !== "accountant" || accountant !== null)
    .map((viewer) => VIEWER_NAMES[viewer]);
  return sentence(names.length === 1 ? `only ${names.join("")}` : listFormat.format(names));
}
