import type { BrandName } from "@/shared/brand/brands";
import { BRIDGE_DOTS, EARN_DOTS, LINK_DOTS, PAY_DOTS, SWAP_DOTS } from "./dot-shapes";

export type StepCard = {
  title: string;
  text: string;
  dots: readonly string[];
  brand: BrandName | "hushpot";
  route: string;
};

export const STEP_CARDS: readonly StepCard[] = [
  { title: "Pay", text: "Sends private USDC to a wallet you locked. Set a fixed amount, or a cap the agent never sees.", dots: PAY_DOTS, brand: "zama", route: "Encrypted with Zama" },
  { title: "Swap", text: "Trades private USDC for private BNB in batches, so only the batch total is public.", dots: SWAP_DOTS, brand: "pancakeswap", route: "Through PancakeSwap" },
  { title: "Earn", text: "Puts idle money to work between pay days. The yield is simulated in this preview.", dots: EARN_DOTS, brand: "hushpot", route: "Preview vault" },
  { title: "Bridge", text: "Planned for mainnet: move USDT to another chain, signed by you. It has no testnet, so it is switched off here.", dots: BRIDGE_DOTS, brand: "near", route: "Through NEAR Intents" },
  { title: "Connect", text: "Turns the whole flow into one MCP URL that Claude, Cursor or another client can run.", dots: LINK_DOTS, brand: "mcp", route: "Model Context Protocol" },
];
