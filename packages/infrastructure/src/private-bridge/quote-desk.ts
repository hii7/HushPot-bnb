import type { BridgeFailure } from "@hushpot/application";
import { z } from "zod";
import { requestQuote } from "./one-click";
import { TokenCatalog } from "./token-catalog";

const MAXIMUM_BODY_BYTES = 512;
const MAXIMUM_WHOLE_TOKENS = 1_000_000_000n;
const TOKENS_CACHE = "public, max-age=60, s-maxage=600, stale-while-revalidate=3600";

const orderSchema = z.strictObject({
  token: z.string(),
  amount: z
    .string()
    .regex(/^[1-9]\d{0,45}$/)
    .transform(BigInt),
});

async function readSmallJson(request: Request): Promise<unknown> {
  const reader = request.body?.getReader();
  if (!reader) return null;
  const decoder = new TextDecoder();
  let text = "";
  let size = 0;
  for (let part = await reader.read(); !part.done; part = await reader.read()) {
    size += part.value.byteLength;
    if (size > MAXIMUM_BODY_BYTES) {
      await reader.cancel();
      return null;
    }
    text += decoder.decode(part.value, { stream: true });
  }
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}

function answer(body: unknown, status = 200, cacheControl = "no-store"): Response {
  return Response.json(body, { status, headers: { "cache-control": cacheControl } });
}

function refuse(error: BridgeFailure, status: number): Response {
  return answer({ error }, status);
}

function report(problem: string, error: unknown) {
  console.warn(problem, error instanceof Error ? error.name : "unknown");
}

export function createQuoteDesk(apiKey: string | undefined) {
  const catalog = new TokenCatalog();
  return {
    async tokens(): Promise<Response> {
      try {
        const tokens = await catalog.list();
        return answer(
          tokens.map(({ id, symbol, chain, decimals }) => ({ id, symbol, chain, decimals })),
          200,
          TOKENS_CACHE,
        );
      } catch (error) {
        report("The NEAR Intents token list failed", error);
        return refuse("no-tokens", 502);
      }
    },

    async quote(request: Request): Promise<Response> {
      const order = orderSchema.safeParse(await readSmallJson(request));
      if (!order.success) return refuse("no-quote", 400);
      const { token: id, amount } = order.data;
      try {
        const token = await catalog.find(id);
        if (!token || amount > MAXIMUM_WHOLE_TOKENS * 10n ** BigInt(token.decimals)) return refuse("no-quote", 400);
        const quote = await requestQuote(token, amount, apiKey);
        if (!quote) return refuse("no-quote", 502);
        return answer({ ...quote, arrives: quote.arrives.toString(), atLeast: quote.atLeast.toString() });
      } catch (error) {
        report("The NEAR Intents quote failed", error);
        return refuse("no-quote", 502);
      }
    },
  };
}
