import assert from "node:assert/strict";
import type { BridgeOrder, BridgeToken, Result } from "@hushpot/application";
import { NearQuotes } from "../src/private-bridge/index";
import { createQuoteDesk } from "../src/private-bridge/quote-desk";
import quotableTokens from "../src/private-bridge/quotable-tokens.json";

const BASE_URL = "https://hushpot.test/api/bridge";
const NEAR_QUOTE_URL = "https://1click.chaindefuser.com/v0/quote";
const NEAR_TOKENS_URL = "https://1click.chaindefuser.com/v0/tokens";
const USDC_ON_BNB_CHAIN = "nep141:bnb-0x8ac76a51cc950d9822d68b83fe1ad97b32cd580d.omdep.near";
const PLACEHOLDER = "0x1111111111111111111111111111111111111111";
const PARTNER_KEY = "test-partner-key";
const LEADING_TOKENS = ["ETH Ethereum", "ETH Base", "ETH Arbitrum", "SOL Solana", "BTC Bitcoin", "USDC Ethereum"];

type Upstream = { body: Record<string, unknown>; key: string | null };
type Answer = { body: unknown; status?: number };

const network = globalThis.fetch;
const upstream: Upstream[] = [];
let listRequests = 0;
let listIsDown = false;
let desk = createQuoteDesk(undefined);
let stub: ((request: Upstream) => Answer) | null = null;

globalThis.fetch = async (input, init) => {
  const request = new Request(input, init);
  if (request.url === `${BASE_URL}/tokens`) return desk.tokens();
  if (request.url === `${BASE_URL}/quote`) return desk.quote(request);
  if (request.url === NEAR_TOKENS_URL) {
    listRequests += 1;
    return listIsDown ? new Response("down", { status: 503 }) : network(request);
  }
  assert.equal(request.url, NEAR_QUOTE_URL);
  const seen = { body: await request.clone().json(), key: request.headers.get("x-api-key") };
  upstream.push(seen);
  if (!stub) return network(request);
  const { body, status = 200 } = stub(seen);
  return Response.json(body, { status });
};

function unwrap<Value>(result: Result<Value, string>): Value {
  if (!result.ok) assert.fail(result.error);
  return result.value;
}

function ask(body: string): Promise<Response> {
  return desk.quote(new Request(`${BASE_URL}/quote`, { method: "POST", body }));
}

function stubbedQuote(confidentiality: unknown, dry: unknown = true): Answer {
  return {
    body: {
      quote: { amountOut: "99900000123456789012", minAmountOut: "99400000000000000000", timeEstimate: 40 },
      quoteRequest: { dry, confidentiality },
    },
  };
}

const quotes = new NearQuotes(BASE_URL);
const tokens = unwrap(await quotes.tokens());
const chains = new Set(tokens.map(({ chain }) => chain));

function find(symbol: string, chain: string): BridgeToken {
  const token = tokens.find((candidate) => candidate.symbol === symbol && candidate.chain === chain);
  if (!token) assert.fail(`${symbol} on ${chain} is missing`);
  return token;
}

assert.equal(tokens.length, new Set(tokens.map(({ id }) => id)).size);
assert.equal(tokens.length, new Set(tokens.map(({ symbol, chain }) => `${symbol} ${chain}`)).size);
assert.ok(tokens.length > 100 && tokens.length <= quotableTokens.length);
assert.ok(tokens.every(({ symbol }) => !symbol.includes("DEPRECATED")));
assert.ok(tokens.every(({ id }) => id !== USDC_ON_BNB_CHAIN));
assert.deepEqual(Object.keys(tokens[0] ?? {}), ["id", "symbol", "chain", "decimals"]);
assert.deepEqual(tokens.slice(0, 6).map(({ symbol, chain }) => `${symbol} ${chain}`), LEADING_TOKENS);
unwrap(await quotes.tokens());
assert.equal(listRequests, 1);
console.log("PASS token list:", tokens.length, "tokens on", chains.size, "chains, fetched once");

const live: [string, string, bigint][] = [
  ["SOL", "Solana", 1_000_000_000n],
  ["ETH", "Ethereum", 50_000_000_000_000_000n],
  ["USDC", "Base", 100_000_000n],
  ["BTC", "Bitcoin", 200_000n],
  ["APT", "Aptos", 10_000_000_000n],
];
for (const [symbol, chain, amount] of live) {
  const { arrives, atLeast, seconds, confidential } = unwrap(await quotes.quote({ token: find(symbol, chain), amount }));
  assert.ok(atLeast > 0n && atLeast <= arrives);
  assert.equal(confidential, false);
  if (symbol === "USDC") assert.ok(arrives > 99_000_000n && arrives < 101_000_000n);
  const request = upstream.at(-1);
  assert.equal(request?.key, null);
  assert.equal(request?.body.confidentiality, undefined);
  assert.equal(request?.body.destinationAsset, USDC_ON_BNB_CHAIN);
  assert.equal(request?.body.recipient, PLACEHOLDER);
  console.log("PASS live standard quote", symbol, chain, Number(arrives) / 1e6, "USDC", seconds, "s");
}

const order: BridgeOrder = { token: find("USDC", "Base"), amount: 100_000_000n };
const valid = { token: order.token.id, amount: "100000000" };
const calls = upstream.length;
const refused = [
  "",
  "not json",
  "[]",
  JSON.stringify({ ...valid, token: "nep141:unknown.near" }),
  JSON.stringify({ ...valid, token: USDC_ON_BNB_CHAIN }),
  JSON.stringify({ ...valid, token: "__proto__" }),
  JSON.stringify({ ...valid, amount: "0" }),
  JSON.stringify({ ...valid, amount: "-5" }),
  JSON.stringify({ ...valid, amount: "1.5" }),
  JSON.stringify({ ...valid, amount: 100_000_000 }),
  JSON.stringify({ ...valid, amount: "1000000000000001" }),
  JSON.stringify({ ...valid, amount: "9".repeat(60) }),
  JSON.stringify({ ...valid, recipient: PLACEHOLDER }),
  JSON.stringify({ ...valid, dry: false }),
  JSON.stringify(valid) + " ".repeat(2_000),
];
for (const body of refused) {
  const response = await ask(body);
  assert.equal(response.status, 400, body.slice(0, 120));
  assert.equal(response.headers.get("cache-control"), "no-store");
}
assert.equal(upstream.length, calls);
assert.deepEqual(await quotes.quote({ ...order, amount: 0n }), { ok: false, error: "no-quote" });
console.log("PASS bad tokens and amounts are refused before NEAR Intents is asked");

desk = createQuoteDesk(PARTNER_KEY);
stub = ({ body }) => stubbedQuote(body.confidentiality);
const confidentialQuote = unwrap(await quotes.quote(order));
assert.deepEqual(confidentialQuote, { order, arrives: 99_900_000n, atLeast: 99_400_000n, seconds: 40, confidential: true });
assert.equal(upstream.at(-1)?.key, PARTNER_KEY);
assert.equal(upstream.at(-1)?.body.confidentiality, "basic");
console.log("PASS the key and the confidential mode go together (stubbed NEAR Intents)");

const answers: Answer[] = [
  { status: 401, body: { message: `secret ${PARTNER_KEY}` } },
  stubbedQuote("public"),
  stubbedQuote("basic", false),
  { body: {} },
];
const warnings: unknown[] = [];
const { warn } = console;
console.warn = (...parts) => void warnings.push(...parts);
for (const answer of answers) {
  const before = upstream.length;
  stub = () => answer;
  const response = await ask(JSON.stringify(valid));
  assert.equal(response.status, 502);
  assert.equal(await response.text(), JSON.stringify({ error: "no-quote" }));
  assert.equal(upstream.length, before + 1);
}
console.log("PASS a refused confidential quote never becomes a standard one");

desk = createQuoteDesk(`${PARTNER_KEY}\nbroken`);
assert.equal((await ask(JSON.stringify(valid))).status, 502);
assert.ok(warnings.length > 0 && !warnings.join(" ").includes(PARTNER_KEY));
console.log("PASS the key is never logged");

desk = createQuoteDesk("");
listIsDown = true;
assert.deepEqual(await quotes.tokens(), { ok: false, error: "no-tokens" });
listIsDown = false;
unwrap(await quotes.tokens());
console.warn = warn;
console.log("PASS the token list recovers after an outage");

assert.ok(upstream.every(({ body }) => body.dry === true));
console.log("PASS all", upstream.length, "quote requests to NEAR Intents were dry");
