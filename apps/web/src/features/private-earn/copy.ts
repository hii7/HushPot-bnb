import type { EarnActivity } from "@/shared/stores/earn-store";

export const ACTIVITY_LABELS: Record<EarnActivity, string> = {
  opening: "Opening",
  approving: "Approving",
  skipping: "Skipping ahead",
  proving: "Building the proof here",
  sending: "Sending",
};

export const EARN_FACTS = [
  { title: "Public", text: "Your deposit: the wallet and the amount." },
  { title: "Private", text: "Which deposit a withdrawal came from. A matching amount can still hint at it." },
  { title: "Yours alone", text: "You sign this yourself. It is not part of the MCP server, and your agent cannot use it." },
];
