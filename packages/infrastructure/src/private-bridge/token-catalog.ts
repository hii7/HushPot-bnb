import type { BridgeToken } from "@hushpot/application";
import { z } from "zod";
import { ORIGIN_CHAINS } from "./origin-chains";
import quotableTokens from "./quotable-tokens.json";

const TOKENS_URL = "https://1click.chaindefuser.com/v0/tokens";
const TIMEOUT_MS = 15_000;
const LIFETIME_MS = 10 * 60_000;
const KNOWN_SYMBOLS = ["ETH", "SOL", "BTC", "USDC", "USDT"];
const KNOWN_CHAINS = ["eth", "sol", "btc", "base", "arb"];

export type QuotableToken = BridgeToken & { refundTo: string };

const listSchema = z.array(
  z.object({
    assetId: z.string(),
    blockchain: z.string(),
    symbol: z.string().min(1),
    decimals: z.number().int().min(0).max(36),
  }),
);
type Listed = z.infer<typeof listSchema>[number];

const quotable = new Set(quotableTokens);
const chainOrder = [...ORIGIN_CHAINS.keys()];

function rank({ symbol, blockchain }: Listed): number {
  const isKnown = KNOWN_SYMBOLS.includes(symbol) && KNOWN_CHAINS.includes(blockchain);
  return isKnown ? KNOWN_SYMBOLS.indexOf(symbol) : KNOWN_SYMBOLS.length;
}

function byFame(left: Listed, right: Listed): number {
  return (
    rank(left) - rank(right) ||
    chainOrder.indexOf(left.blockchain) - chainOrder.indexOf(right.blockchain) ||
    left.symbol.localeCompare(right.symbol)
  );
}

async function loadTokens(): Promise<QuotableToken[]> {
  const response = await fetch(TOKENS_URL, { cache: "no-store", signal: AbortSignal.timeout(TIMEOUT_MS) });
  if (!response.ok) throw new Error("NEAR Intents has no token list");
  const listed = listSchema.parse(await response.json());
  return listed
    .filter(({ assetId }) => quotable.has(assetId))
    .sort(byFame)
    .flatMap(({ assetId, blockchain, symbol, decimals }) => {
      const chain = ORIGIN_CHAINS.get(blockchain);
      return chain ? [{ id: assetId, symbol, chain: chain.name, decimals, refundTo: chain.placeholder }] : [];
    });
}

export class TokenCatalog {
  private tokens: Promise<QuotableToken[]> | null = null;
  private expiresAt = 0;

  list(): Promise<QuotableToken[]> {
    if (this.tokens && Date.now() < this.expiresAt) return this.tokens;
    const loading = loadTokens();
    this.tokens = loading;
    this.expiresAt = Date.now() + LIFETIME_MS;
    loading.catch(() => {
      this.tokens = null;
    });
    return loading;
  }

  async find(id: string): Promise<QuotableToken | undefined> {
    return (await this.list()).find((token) => token.id === id);
  }
}
