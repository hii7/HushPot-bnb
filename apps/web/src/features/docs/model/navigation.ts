export type DocsPage = { slug: string; file: string; title: string; description: string };

export type DocsGroup = { title: string; pages: readonly DocsPage[] };

function page(slug: string, title: string, description: string): DocsPage {
  return { slug, file: slug, title, description };
}

export const DOCS_GROUPS: readonly DocsGroup[] = [
  {
    title: "Start here",
    pages: [
      {
        slug: "",
        file: "what-is-hushpot",
        title: "What is HushPot?",
        description: "Private stablecoin orchestration: compose a strategy, seal it, and let your AI agent run it.",
      },
      page("quickstart", "Your first private flow", "From an empty wallet to an MCP server your agent can run, with free test money."),
      page("wallet/profile", "Profile and test money", "Get test USDC, make it private, and open your encrypted balance."),
    ],
  },
  {
    title: "The HushPot model",
    pages: [
      page("model/flows", "Flows and pots", "What a flow holds, what is locked when you publish, and how its pot works."),
      page("model/runs", "Approvals and runs", "How a run starts, what the contract checks, and what happens when something is wrong."),
      page("model/strategies", "Private strategies", "How your wallets, steps and rules stay sealed until the first run, and who can open them."),
      page("model/privacy", "Who can see what", "What is encrypted, what stays public, and who can open each amount."),
      page("model/receipts", "Receipts", "Check what was paid, and see a run through the eyes of your agent or the public."),
    ],
  },
  {
    title: "Compose a flow",
    pages: [
      page("compose/canvas", "The canvas", "Add, arrange and edit steps, and find out what is still missing."),
      page("compose/templates", "Private templates", "Start from a ready-made flow for salaries, invoices, treasury or gas."),
      page("compose/steps", "Step types", "Pay, Swap and Earn, and the difference between fixed amounts and caps."),
      page("compose/simulate", "Simulate a flow", "Test a draft against the real contract before you publish it."),
      page("compose/export", "Export an MCP server", "Publish a flow, fill its pot and get one URL for your agent."),
    ],
  },
  {
    title: "Work with agents",
    pages: [
      page("agents/connect", "Connect an agent", "Add a flow to Claude Code, Cursor, OpenCode, Windsurf or another MCP client."),
      page("agents/signer", "The local signer", "Keep the agent wallet on your computer, and limit it to HushPot runs."),
      page("agents/tools", "MCP tools", "Reference for preview, run and status, and what your agent is told when a run is refused."),
    ],
  },
  {
    title: "Private Earn",
    pages: [
      page("private-earn/overview", "How Private Earn works", "Aave yield on idle USDT through Privacy Pools, without linking the withdrawal to your deposit."),
      page("private-earn/simulated-mainnet", "Simulated mainnet", "Run the real contracts on a local copy of BNB mainnet, with test money."),
    ],
  },
  {
    title: "Bridge",
    pages: [
      page("bridge/overview", "Bridge with NEAR Intents", "Bring in a token from another chain as private USDC, with a live quote and a simulated arrival."),
    ],
  },
  {
    title: "Reference",
    pages: [
      page("reference/contracts", "Contracts", "Addresses on BSC testnet, and who can call what."),
      page("reference/run-locally", "Run it locally", "Start HushPot on your computer, with commands and settings."),
      page("reference/troubleshooting", "Troubleshooting", "Answers to the messages and problems you are most likely to meet."),
      page("reference/status", "Status and limits", "What works today, what works with limits, and what does not exist yet."),
    ],
  },
];

export const DOCS_PAGES: readonly DocsPage[] = DOCS_GROUPS.flatMap(({ pages }) => pages);

export function docsHref({ slug }: Pick<DocsPage, "slug">): string {
  return slug ? `/docs/${slug}` : "/docs";
}

export function rawHref({ slug }: Pick<DocsPage, "slug">): string {
  return slug ? `/docs/raw/${slug}` : "/docs/raw";
}

export function findDocsPage(segments: readonly string[] | undefined): DocsPage | undefined {
  const slug = (segments ?? []).join("/");
  return DOCS_PAGES.find((entry) => entry.slug === slug);
}

export function findGroup(page: DocsPage): DocsGroup | undefined {
  return DOCS_GROUPS.find(({ pages }) => pages.includes(page));
}

export function neighboursOf(page: DocsPage): { previous?: DocsPage; next?: DocsPage } {
  const index = DOCS_PAGES.indexOf(page);
  return { previous: DOCS_PAGES[index - 1], next: DOCS_PAGES[index + 1] };
}

export const DOCS_PARAMS = DOCS_PAGES.map(({ slug }) => ({ slug: slug ? slug.split("/") : [] }));
