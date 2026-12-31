export type LandingLink = { href: string; label: string };

export const SECTION_LINKS: readonly LandingLink[] = [
  { href: "#canvas", label: "Canvas" },
  { href: "#checks", label: "Checks" },
  { href: "#privacy", label: "Privacy" },
  { href: "#steps", label: "Steps" },
];

export const FOOTER_COLUMNS: readonly { title: string; links: readonly LandingLink[] }[] = [
  {
    title: "App",
    links: [
      { href: "/flows", label: "Flows" },
      { href: "/templates", label: "Templates" },
      { href: "/funds", label: "Test funds" },
      { href: "/connect", label: "Connect AI" },
    ],
  },
  {
    title: "Learn",
    links: [
      { href: "/privacy", label: "Public vs private" },
      { href: "/flows/new", label: "Compose a flow" },
      { href: "https://modelcontextprotocol.io", label: "What is MCP?" },
    ],
  },
  {
    title: "Built with",
    links: [
      { href: "https://docs.zama.org/protocol", label: "Zama" },
      { href: "https://www.bnbchain.org", label: "BNB Chain" },
      { href: "https://docs.near-intents.org", label: "NEAR Intents" },
    ],
  },
];
