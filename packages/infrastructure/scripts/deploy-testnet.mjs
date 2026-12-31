import { randomUUID } from "node:crypto";
import { existsSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { createPublicClient, http, numberToHex } from "viem";
import { nextDeployment, TOTAL } from "./deployment-plan.mjs";

const RPC = process.env.DEPLOY_RPC_URL ?? "https://bsc-testnet-rpc.publicnode.com";
const TARGET = process.env.DEPLOY_OUTPUT ?? new URL("../src/bsc-testnet.json", import.meta.url).pathname;
const PROGRESS = `${TARGET}.progress`;
const PORT = Number(process.env.DEPLOY_PORT ?? 4397);
const secret = `/${randomUUID()}`;

const reader = createPublicClient({ transport: http(RPC), pollingInterval: 1_000 });
if ((await reader.getChainId()) !== 97) throw new Error("This only deploys to BSC testnet");

const done = existsSync(PROGRESS) ? JSON.parse(readFileSync(PROGRESS, "utf8")) : {};

async function describeNext(from) {
  const step = nextDeployment(done);
  if (!step) return finish();
  const gas = await reader.estimateGas({ account: from, data: step.data });
  return { ...step, total: TOTAL, gas: numberToHex((gas * 12n) / 10n) };
}

function finish() {
  const { hushPot, swap, privateBnb, earn, privateShare } = done;
  writeFileSync(TARGET, `${JSON.stringify({ hushPot, swap, privateBnb, earn, privateShare }, null, 2)}\n`);
  rmSync(PROGRESS, { force: true });
  console.log(`Saved the addresses to ${TARGET}`);
  setTimeout(() => process.exit(0), 1_000);
  return { finished: true };
}

const ACTIONS = {
  "/next": ({ from }) => describeNext(from),
  "/sent": async ({ from, name, hash }) => {
    if (nextDeployment(done)?.name !== name) throw new Error("This step was already finished");
    const receipt = await reader.waitForTransactionReceipt({ hash });
    if (receipt.status !== "success" || !receipt.contractAddress) throw new Error(`Transaction ${hash} failed`);
    done[name] = receipt.contractAddress;
    writeFileSync(PROGRESS, JSON.stringify(done));
    console.log(`${name} ${receipt.contractAddress} ${hash}`);
    return describeNext(from);
  },
};

const page = readFileSync(new URL("./deploy-page.html", import.meta.url));

createServer(async (request, response) => {
  if (request.method === "GET" && request.url === secret) {
    return response.writeHead(200, { "content-type": "text/html" }).end(page);
  }
  const action = request.method === "POST" && request.url?.startsWith(secret) && ACTIONS[request.url.slice(secret.length)];
  if (!action) return response.writeHead(404).end();
  let body = "";
  for await (const chunk of request) body += chunk;
  try {
    response.writeHead(200, { "content-type": "application/json" }).end(JSON.stringify(await action(JSON.parse(body))));
  } catch (error) {
    response.writeHead(500, { "content-type": "application/json" }).end(JSON.stringify({ error: error.shortMessage ?? error.message }));
  }
}).listen(PORT, "127.0.0.1", () => console.log(`Open http://127.0.0.1:${PORT}${secret}`));
