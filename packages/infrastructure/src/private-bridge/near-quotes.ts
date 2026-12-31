import {
  fail,
  succeed,
  type BridgeFailure,
  type BridgeOrder,
  type BridgeQuote,
  type BridgeQuotes,
  type BridgeToken,
  type Result,
} from "@hushpot/application";

const TIMEOUT_MS = 35_000;

type QuoteAnswer = { arrives: string; atLeast: string; seconds: number; confidential: boolean };

export class NearQuotes implements BridgeQuotes {
  constructor(private readonly baseUrl = "/api/bridge") {}

  async tokens(): Promise<Result<readonly BridgeToken[], BridgeFailure>> {
    try {
      return succeed(await this.ask<BridgeToken[]>("tokens"));
    } catch {
      return fail("no-tokens");
    }
  }

  async quote(order: BridgeOrder): Promise<Result<BridgeQuote, BridgeFailure>> {
    try {
      const { arrives, atLeast, seconds, confidential } = await this.ask<QuoteAnswer>("quote", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ token: order.token.id, amount: order.amount.toString() }),
      });
      return succeed({ order, arrives: BigInt(arrives), atLeast: BigInt(atLeast), seconds, confidential });
    } catch {
      return fail("no-quote");
    }
  }

  private async ask<Answer>(path: string, init?: RequestInit): Promise<Answer> {
    const response = await fetch(`${this.baseUrl}/${path}`, { ...init, signal: AbortSignal.timeout(TIMEOUT_MS) });
    if (!response.ok) throw new Error(`The bridge answered ${response.status}`);
    return (await response.json()) as Answer;
  }
}
