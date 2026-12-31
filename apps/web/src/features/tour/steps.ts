import { findFlowLink, findMark, findReceiptLink, inDialog } from "./marks";
import { PLACES, type PlaceName } from "./places";
import type { World } from "./world";

export type TourLink = { href: string; label: string };

export type Detour = { text: string; target?: HTMLElement | null; link?: TourLink };

export type TourStep = {
  title: string;
  text: string;
  place?: PlaceName;
  target?: () => HTMLElement | null;
  avoid?: () => HTMLElement | null;
  done?: (world: World) => boolean | undefined;
  optional?: boolean;
  reading?: boolean;
  withoutWallet?: boolean;
  detour?: (world: World) => Detour | null;
  link?: TourLink;
};

const onReceipt = ({ path }: World) => PLACES.receipt.matches(path);
const onFlow = ({ path }: World) => PLACES.flow.matches(path);
const simulation = () => inDialog("#guardrails");
const blanks = () => findMark("fill") ?? findMark("issues");

function fillFirst(): Detour | null {
  const target = blanks();
  return target && { text: "This flow has blanks again. Open this list and choose Fill with test data first.", target };
}

function openFirst({ flowSealed }: World): Detour | null {
  if (!flowSealed) return null;
  return { text: "This flow is sealed in this browser. Press Open with your wallet and sign once. No money moves." };
}

function beforeRun(world: World): Detour | null {
  const alreadyRan = world.flow !== null && world.flow.lastRunAt !== null && !findMark("approve") && !findMark("run");
  if (!alreadyRan) return openFirst(world);
  return { text: "This flow already ran. Find it under History on this page and press View receipt.", target: findReceiptLink() };
}

function nextRunField(): HTMLElement | null {
  const fields = findMark("run-form")?.querySelectorAll<HTMLInputElement>('input[inputmode="decimal"]') ?? [];
  const empty = [...fields].find(({ value }) => value === "");
  return empty?.closest("li") ?? findMark("run-confirm");
}

export const STEPS: readonly TourStep[] = [
  {
    title: "Connect your wallet",
    text: "A wallet is your account here. Press Connect and confirm in the wallet window. Connecting moves no money.",
    target: () => findMark("connect"),
    done: ({ wallet }) => (wallet === "checking" ? undefined : wallet === "ready"),
  },
  {
    title: "Coins for the network fee",
    text: "Every action here costs a tiny fee, paid in test BNB. If your wallet has none, get some from this free faucet first.",
    place: "profile",
    target: () => findMark("test-bnb"),
  },
  {
    title: "Get test money",
    text: "Press this button and confirm in your wallet. You receive 10,000 test USDC. It has no real value.",
    place: "profile",
    target: () => findMark("faucet"),
    done: ({ balances }) => balances?.publicUsdc !== undefined && balances.publicUsdc > 0n,
  },
  {
    title: "Make some of it private",
    text: "Type 1000 and press Make private. This amount is public, but the balance it goes into is encrypted. Your wallet may ask twice.",
    place: "profile",
    target: () => findMark("make-private"),
    done: ({ balances, hasConverted }) => balances ? hasConverted || (balances.privateUsdc ?? 0n) > 0n : undefined,
  },
  {
    title: "Open your private balance",
    text: "Everyone else sees only an encrypted value. Press Reveal balance and sign to read the number. Signing is free and moves no money.",
    place: "profile",
    target: () => findMark("reveal-balance"),
    done: ({ balances }) => balances ? balances.privateUsdc !== null : undefined,
  },
  {
    title: "Pick a ready-made flow",
    text: "A flow is a list of payments with fixed rules. Press Use template on this one, it is the simplest to start with.",
    place: "templates",
    target: () => findMark("use-template"),
    done: ({ path }) => PLACES.canvas.matches(path),
  },
  {
    title: "This is your flow",
    text: "Each card is one payment. You could add more steps, but the template already has all you need.",
    place: "canvas",
    target: () => findMark("steps"),
  },
  {
    title: "Fill in the blanks",
    text: "Open this list and choose Fill with test data. It adds example wallets and small amounts, so you can try the flow safely.",
    place: "canvas",
    target: blanks,
    avoid: () => findMark("fill")?.closest("ul") ?? null,
    done: () => (findMark("draft-ready") ? true : findMark("issues") ? false : undefined),
  },
  {
    title: "Try it without risk",
    text: "Press Simulate to test the flow against the real contract. Nothing is published and no money moves.",
    place: "canvas",
    target: () => findMark("simulate"),
    done: () => simulation() !== null,
    optional: true,
    detour: fillFirst,
  },
  {
    title: "Read the result",
    text: "This lists every payment and what stays in the pot. The contract enforces the guardrails, not the AI.",
    place: "canvas",
    target: () => inDialog('[aria-labelledby="transaction-preview"]'),
    done: () => simulation() === null,
    optional: true,
    reading: true,
    detour: () => (simulation() ? null : { text: "The result is closed. Press Next to go on, or Back to simulate again." }),
  },
  {
    title: "Export the flow",
    text: "Export MCP publishes the flow and makes a link for an AI agent. Press it to review everything first.",
    place: "canvas",
    target: () => (simulation() ? inDialog("footer button:last-of-type") : findMark("export")),
    done: () => findMark("publish-confirm") !== null,
    detour: fillFirst,
  },
  {
    title: "Check, then confirm",
    text: "After this nobody can change the wallets or limits, not even you. Press Export MCP and confirm each request in your wallet.",
    place: "canvas",
    target: () => findMark("publish-confirm"),
    done: (world) => findMark("open-flow") !== null || (onFlow(world) && (findMark("approve") ?? findMark("run")) !== null),
    detour: () =>
      fillFirst() ??
      (findMark("publish-confirm") ? null : { text: "The review is closed. Press Export MCP to open it again.", target: findMark("export") }),
  },
  {
    title: "Your flow is live",
    text: "This window has the link for an AI agent. You can connect one later. Press Open flow to do the first run yourself.",
    target: () => findMark("open-flow"),
    done: onFlow,
    detour: ({ path }) => {
      if (findMark("open-flow")) return null;
      const target = findMark("show-url");
      if (target) return { text: "The window is closed. Press Show MCP URL to open it again.", target };
      const text = "Your flow is saved under Flows. Open it from the list. If it is sealed, press Open with your wallet first.";
      return path === "/flows" ? { text, target: findFlowLink() } : { text, link: { href: "/flows", label: "Go to Flows" } };
    },
  },
  {
    title: "You decide when it runs",
    text: "Nothing runs without your approval. Press Approve next run and confirm in your wallet. It allows one run only.",
    place: "flow",
    target: () => findMark("approve"),
    done: (world) => onReceipt(world) || (findMark("run") ? true : findMark("approve") ? false : undefined),
    detour: beforeRun,
  },
  {
    title: "Start the run",
    text: "An AI agent would normally ask for this. Press Run now to do it yourself.",
    place: "flow",
    target: () => findMark("run"),
    done: (world) => onReceipt(world) || findMark("run-form") !== null,
    detour: beforeRun,
  },
  {
    title: "Enter the amount",
    text: "Type 60 where it asks for an amount, then press Run now. This first run makes the wallets in the flow public. The amounts stay private.",
    place: "flow",
    target: nextRunField,
    done: onReceipt,
    detour: (world) =>
      beforeRun(world) ??
      (findMark("run-form") ? null : { text: "The run window is closed. Press Run now to open it again.", target: findMark("run") }),
  },
  {
    title: "Your first receipt",
    text: "The run is done and only bars show. Press Reveal amounts to read what was paid.",
    place: "receipt",
    target: () => findMark("reveal-amounts"),
    done: ({ receiptOpened }) => receiptOpened,
    detour: openFirst,
  },
  {
    title: "See what others see",
    text: "Switch between the views. Public shows what anyone can read: which wallets were paid, but not how much.",
    place: "receipt",
    target: () => findMark("viewer"),
    detour: openFirst,
  },
  {
    title: "Keep a copy",
    text: "Save as PDF stores the view you picked. In your own view the amounts are readable, so choose who you send it to.",
    place: "receipt",
    target: () => findMark("save-pdf"),
    detour: openFirst,
  },
  {
    title: "That is the whole loop",
    text: "You made money private, locked a flow, approved one run and read its receipt. Next, let an AI agent ask for the runs.",
    withoutWallet: true,
    link: { href: "/connect", label: "Connect an AI" },
  },
];
