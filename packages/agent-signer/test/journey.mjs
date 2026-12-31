import assert from "node:assert/strict";
import { execFileSync, spawn } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { register } from "tsx/esm/api";
import { createWalletClient, encodeAbiParameters, encodeFunctionData, http, parseAbi, parseEventLogs, toHex } from "viem";
import { privateKeyToAccount } from "viem/accounts";

register();
const { createReader, createStrategyKey, describeChain, hashStrategy, hushPotAbi, saltFrom, sealStrategy } = await import(
  "@hushpot/infrastructure/agent"
);
const { openOwnerSdk } = await import("./owner-sdk.ts");

const deployment = JSON.parse(process.env.NEXT_PUBLIC_HUSHPOT_DEPLOYMENT);
assert.equal(deployment.chainId, 31337, "this test only runs on a local node");
const base = process.env.HUSHPOT_ORIGIN ?? "http://localhost:3100";
const signerPath = fileURLToPath(new URL("../bin/hushpot-signer.mjs", import.meta.url));
const home = mkdtempSync(join(tmpdir(), "hushpot-signer-"));
const env = { ...process.env, HOME: home };

const USDC = 1_000_000n;
const SALARY = 1_234n * USDC;
const CAP = 567n * USDC;
const POT = 5_678n * USDC;
const PUBLISHED_ANVIL_KEY = "0x59c6995e998f97a5a0044966f0945389dc9e86dae88c7a8412f4603b6b78690d";
const budi = "0x1000000000000000000000000000000000000001";
const store = "0x1000000000000000000000000000000000000002";
const stranger = "0x1000000000000000000000000000000000000003";

const owner = privateKeyToAccount(PUBLISHED_ANVIL_KEY);
const reader = createReader(deployment);
const wallet = createWalletClient({ account: owner, chain: describeChain(deployment), transport: http(deployment.rpcUrls[0]) });
const usdcAbi = parseAbi([
  "function mint(address,uint256)",
  "function approve(address,uint256)",
  "function wrap(address,uint256)",
  "function confidentialTransferAndCall(address,bytes32,bytes,bytes)",
]);
const seen = [];

function pass(name) {
  console.log("PASS", name);
}

async function send(address, abi, functionName, args) {
  const { request } = await reader.simulateContract({ account: owner, address, abi, functionName, args });
  return reader.waitForTransactionReceipt({ hash: await wallet.writeContract(request) });
}

async function callTool(url, name, args = {}) {
  const response = await fetch(url, {
    method: "POST",
    headers: { "content-type": "application/json", accept: "application/json, text/event-stream" },
    body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/call", params: { name, arguments: args } }),
  });
  const body = await response.text();
  const message = JSON.parse(body.startsWith("{") ? body : body.split("\n").find((line) => line.startsWith("data: {")).slice(6));
  assert.ok(message.result, body);
  const text = message.result.content[0].text;
  seen.push(text);
  return { failed: message.result.isError === true, text };
}

function startSigner() {
  const child = spawn(process.execPath, [signerPath], { env, stdio: ["pipe", "pipe", "pipe"] });
  const waiting = new Map();
  let buffer = "";
  let id = 0;
  child.stderr.on("data", (chunk) => seen.push(String(chunk)));
  child.stdout.on("data", (chunk) => {
    seen.push(String(chunk));
    buffer += chunk;
    const lines = buffer.split("\n");
    buffer = lines.pop();
    for (const line of lines.filter(Boolean)) {
      const message = JSON.parse(line);
      waiting.get(message.id)?.(message);
    }
  });
  const request = (method, params) =>
    new Promise((resolve) => {
      id += 1;
      waiting.set(id, resolve);
      child.stdin.write(`${JSON.stringify({ jsonrpc: "2.0", id, method, params })}\n`);
    });
  return {
    async open() {
      await request("initialize", { protocolVersion: "2025-06-18", capabilities: {}, clientInfo: { name: "journey", version: "1" } });
      child.stdin.write(`${JSON.stringify({ jsonrpc: "2.0", method: "notifications/initialized" })}\n`);
    },
    async sign(transaction) {
      const { result, error } = await request("tools/call", { name: "sign_and_send", arguments: transaction });
      assert.ok(result, JSON.stringify(error));
      return { failed: result.isError === true, text: result.content[0].text };
    },
    close: () => child.kill(),
  };
}

const signer = startSigner();
try {
  const agent = execFileSync(process.execPath, [signerPath, "create"], { env, encoding: "utf8" }).trim();
  assert.match(agent, /^0x[0-9a-fA-F]{40}$/);
  const keyFile = join(home, ".hushpot", "agent-key");
  assert.equal(statSync(keyFile).mode & 0o777, 0o600);
  assert.throws(() => execFileSync(process.execPath, [signerPath, "create"], { env, stdio: "pipe" }), /already exists/);
  assert.equal(execFileSync(process.execPath, [signerPath, "address"], { env, encoding: "utf8" }).trim(), agent);
  pass("agent wallet is created once, privately");

  await reader.request({ method: "anvil_setBalance", params: [agent, toHex(10n ** 18n)] });
  await send(deployment.usdc, usdcAbi, "mint", [owner.address, 10_000n * USDC]);
  await send(deployment.usdc, usdcAbi, "approve", [deployment.privateUsdc, 10_000n * USDC]);
  await send(deployment.privateUsdc, usdcAbi, "wrap", [owner.address, 10_000n * USDC]);

  const sdk = await openOwnerSdk(deployment, reader, wallet);
  const encrypt = (values, contractAddress) => sdk.encrypt({ values, contractAddress, userAddress: owner.address });
  const amounts = (values) => values.map((value) => ({ value, type: "euint64" }));
  const strategyKey = createStrategyKey();
  const sealed = await encrypt([{ value: BigInt(strategyKey), type: "euint256" }, ...amounts([SALARY, CAP, 0n, 0n, 0n])], deployment.hushPot);
  const { timestamp } = await reader.getBlock();
  const strategy = {
    agent,
    accountant: "0x0000000000000000000000000000000000000000",
    expiresAt: Number(timestamp) + 86_400 * 90,
    interval: 0,
    steps: [
      { action: 0, rule: 0, target: budi },
      { action: 0, rule: 1, target: store },
    ],
    salt: saltFrom(strategyKey),
  };
  const oneStep = await sealStrategy({ ...strategy, steps: strategy.steps.slice(1) }, strategyKey);
  assert.equal(oneStep.length, (await sealStrategy(strategy, strategyKey)).length);
  const [sealedKey, ...limits] = sealed.encryptedValues;
  const created = await send(deployment.hushPot, hushPotAbi, "createFlow", [
    hashStrategy(strategy), await sealStrategy(strategy, strategyKey), sealedKey, limits, sealed.inputProof,
  ]);
  const flowId = parseEventLogs({ abi: hushPotAbi, eventName: "FlowCreated", logs: created.logs })[0].args.flowId;
  const funding = await encrypt(amounts([POT]), deployment.privateUsdc);
  await send(deployment.privateUsdc, usdcAbi, "confidentialTransferAndCall", [
    deployment.hushPot, funding.encryptedValues[0], funding.inputProof, encodeAbiParameters([{ type: "uint256" }], [flowId]),
  ]);

  const keyInUrl = strategyKey.slice(2);
  const url = `${base}/api/mcp/${flowId}/${keyInUrl}`;
  const hidden = [agent, budi, store].map((address) => address.slice(2).toLowerCase());
  const mentions = (text) => hidden.some((address) => text.toLowerCase().includes(address));
  const calldata = (await reader.getTransaction({ hash: created.transactionHash })).input;
  const readOnChain = JSON.stringify(
    [created.logs, await reader.readContract({ address: deployment.hushPot, abi: hushPotAbi, functionName: "getFlow", args: [flowId] })],
    (_, value) => (typeof value === "bigint" ? value.toString() : value),
  );
  assert.ok(!mentions(calldata) && !mentions(readOnChain));
  pass("the published transaction, events and storage name no wallet of the strategy");

  const wrongKey = createStrategyKey().slice(2);
  for (const guess of [`${flowId}/${wrongKey}`, `${flowId}/${"0".repeat(64)}`, `${flowId}/short`, `999/${keyInUrl}`, `nonsense/${keyInUrl}`]) {
    for (const tool of ["preview", "status"]) {
      const answer = await callTool(`${base}/api/mcp/${guess}`, tool);
      assert.ok(answer.failed && !mentions(answer.text), answer.text);
    }
    const skill = await fetch(`${base}/api/mcp/${guess}/SKILL.md`);
    assert.equal(skill.status, 404);
    assert.ok(!mentions(await skill.text()));
  }
  assert.equal((await fetch(`${base}/api/mcp/${flowId}`, { method: "POST" })).status, 404);
  pass("a guessed or shortened URL opens nothing");
  const claim = (amount, recipient = store) => ({ recipients: [budi, recipient], amounts: [{ step: 2, amount }] });

  const listed = await fetch(url, {
    method: "POST",
    headers: { "content-type": "application/json", accept: "application/json, text/event-stream" },
    body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/list" }),
  }).then((response) => response.text());
  for (const tool of ["preview", "run", "status"]) assert.ok(listed.includes(`"${tool}"`), listed);
  const plan = JSON.parse((await callTool(url, "preview")).text);
  assert.deepEqual(plan.steps.map((step) => step.youEnterTheAmount), [false, true]);
  assert.equal(plan.agentWallet, agent);
  assert.equal(plan.canRunNow, false);
  pass("preview shows the plan without amounts");

  const unapproved = await callTool(url, "run", claim("420"));
  assert.ok(unapproved.failed && unapproved.text.includes(`${base}/flows/${flowId}`), unapproved.text);
  pass("missing approval returns the owner's link");

  await send(deployment.hushPot, hushPotAbi, "approveNext", [flowId]);
  const redirected = await callTool(url, "run", claim("420", stranger));
  assert.ok(redirected.failed && redirected.text.includes("step 2"), redirected.text);
  for (const bad of ["0", "-5", "abc", "1.2345678"]) assert.ok((await callTool(url, "run", claim(bad))).failed);
  assert.ok((await callTool(url, "run", { recipients: [budi, store], amounts: [] })).failed);
  pass("wrong recipient and bad amounts are refused");

  const withinCap = await callTool(url, "run", claim("567"));
  const aboveCap = await callTool(url, "run", claim("567.000001"));
  const shape = ({ text }) => text.replace(/0x[0-9a-f]{100,}/, "DATA");
  assert.ok(!withinCap.failed && !aboveCap.failed);
  assert.equal(shape(withinCap), shape(aboveCap));
  pass("a bill above the cap looks the same as one within it");

  await signer.open();
  const { transaction } = JSON.parse(aboveCap.text);
  const refusals = [
    { ...transaction, chainId: 56 },
    { ...transaction, to: deployment.privateUsdc },
    { ...transaction, value: "0x1" },
    { ...transaction, data: encodeFunctionData({ abi: hushPotAbi, functionName: "withdraw", args: [flowId] }) },
    { ...transaction, data: "0xdeadbeef" },
  ];
  for (const refused of refusals) {
    const result = await signer.sign(refused);
    assert.ok(result.failed && result.text.startsWith("Refused"), result.text);
  }
  pass("signer refuses anything but a HushPot run");

  const sent = await signer.sign(transaction);
  assert.ok(!sent.failed, sent.text);
  const again = await signer.sign(transaction);
  assert.ok(again.failed && again.text.includes("approve"), again.text);
  pass("signer sends one approved run, and not a second one");

  const status = JSON.parse((await callTool(url, "status")).text);
  assert.equal(status.totalRuns, 1);
  assert.equal(status.latestRuns[0].startedBy, "agent");
  assert.deepEqual(status.latestRuns[0].steps.map((step) => step.progress), ["finished", "finished"]);
  assert.equal(status.latestRuns[0].receiptForTheOwner, `${base}/flows/${flowId}/runs/1`);
  pass("status links the receipt and does not mention payment results");

  const run = await reader.readContract({ address: deployment.hushPot, abi: hushPotAbi, functionName: "getRun", args: [flowId, 1n] });
  const opened = await sdk.decryption.decryptValues(run.paid.map((encryptedValue) => ({ encryptedValue, contractAddress: deployment.hushPot })));
  assert.deepEqual(run.paid.map((handle) => BigInt(opened[handle])), [SALARY, 0n]);
  pass("salary was paid in full, the bill above the cap paid 0");

  const flow = await reader.readContract({ address: deployment.hushPot, abi: hushPotAbi, functionName: "getFlow", args: [flowId] });
  const secrets = ["1234", "1,234", "5678", "5,678", "4444", flow.pot, ...flow.limits, flow.strategyKey, ...run.paid, readFileSync(keyFile, "utf8").trim()];
  const spoken = seen.join("\n").replaceAll(/0x[0-9a-f]{100,}/g, "").replaceAll("567", "");
  for (const secret of secrets) assert.ok(!spoken.includes(secret), `leaked ${String(secret).slice(0, 12)}`);
  pass("no salary, pot, sealed value or key in any reply");
} finally {
  signer.close();
  rmSync(home, { recursive: true, force: true });
}
