import type { BridgeQuote } from "@hushpot/application";
import { z } from "zod";
import { EVM_PLACEHOLDER } from "./origin-chains";
import type { QuotableToken } from "./token-catalog";

const QUOTE_URL = "https://1click.chaindefuser.com/v0/quote";
const USDC_ON_BNB_CHAIN = "nep141:bnb-0x8ac76a51cc950d9822d68b83fe1ad97b32cd580d.omdep.near";
const USDC_SCALE = 10n ** 12n;
const SLIPPAGE_BPS = 50;
const QUOTE_WAIT_MS = 3_000;
const QUOTE_LIFETIME_MS = 60 * 60_000;
const TIMEOUT_MS = 15_000;

const usdc = z
  .string()
  .regex(/^\d{1,40}$/)
  .transform((amount) => BigInt(amount) / USDC_SCALE)
  .refine((amount) => amount > 0n);
const answerSchema = z.object({
  quote: z.object({ amountOut: usdc, minAmountOut: usdc, timeEstimate: z.number().nonnegative() }),
  quoteRequest: z.object({ dry: z.literal(true), confidentiality: z.string() }),
});

export async function requestQuote(
  token: QuotableToken,
  amount: bigint,
  apiKey: string | undefined,
): Promise<Omit<BridgeQuote, "order"> | null> {
  const confidentiality = apiKey ? "basic" : "public";
  const response = await fetch(QUOTE_URL, {
    method: "POST",
    headers: { "content-type": "application/json", ...(apiKey && { "x-api-key": apiKey }) },
    body: JSON.stringify({
      dry: true,
      ...(apiKey && { confidentiality }),
      swapType: "EXACT_INPUT",
      slippageTolerance: SLIPPAGE_BPS,
      originAsset: token.id,
      depositType: "ORIGIN_CHAIN",
      destinationAsset: USDC_ON_BNB_CHAIN,
      amount: amount.toString(),
      refundTo: token.refundTo,
      refundType: "ORIGIN_CHAIN",
      recipient: EVM_PLACEHOLDER,
      recipientType: "DESTINATION_CHAIN",
      deadline: new Date(Date.now() + QUOTE_LIFETIME_MS).toISOString(),
      quoteWaitingTimeMs: QUOTE_WAIT_MS,
    }),
    cache: "no-store",
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!response.ok) {
    console.warn("NEAR Intents refused a quote", response.status);
    return null;
  }
  const { quote, quoteRequest } = answerSchema.parse(await response.json());
  if (quoteRequest.confidentiality !== confidentiality) return null;
  return {
    arrives: quote.amountOut,
    atLeast: quote.minAmountOut,
    seconds: quote.timeEstimate,
    confidential: quoteRequest.confidentiality === "basic",
  };
}
