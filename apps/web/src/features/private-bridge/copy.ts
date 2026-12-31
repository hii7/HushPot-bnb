import type { BridgeActivity } from "@/shared/stores/bridge-store";

export const ACTIVITY_LABELS: Record<BridgeActivity, string> = {
  quoting: "Asking NEAR Intents",
  arriving: "Confirm in your wallet",
  encrypting: "Confirm in your wallet",
};

export const BRIDGE_FACTS = [
  {
    title: "Public",
    text: "The deposit on the other chain, the arrival on BNB Chain, and the amount at the moment you make it private.",
  },
  { title: "Encrypted", text: "Your cUSDC balance after that, and the payments you make with it." },
  {
    title: "The swap in between",
    text: "With a standard quote it is listed on the public NEAR Intents explorer. Confidential mode would keep it private.",
  },
  { title: "Seen by HushPot", text: "Our server asks for the quote, so it sees the token and the amount." },
  { title: "Yours alone", text: "You sign this yourself. It is not part of the MCP server, and your agent cannot use it." },
];
