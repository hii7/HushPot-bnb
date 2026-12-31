import { readFileSync } from "node:fs";
import { encodeDeployData } from "viem";

const USDC = "0xF468c93b4F9c5Fc72698d0674B7C5c61ceD124DC";
const PRIVATE_USDC = "0xbD875FBC6048461f703691793049Da082CeF9e78";
const WBNB = "0xae13d989daC2f0dEbFf460aC112a837C89BAa7cd";
const PANCAKE_ROUTER = "0xD99D1c33F9fC3444f8101754aBC46c52416550D1";

const PLAN = [
  { name: "hushPot", contract: "HushPot", title: "HushPot, the flows and pots", args: () => [PRIVATE_USDC] },
  {
    name: "privateBnb",
    contract: "ConfidentialWrapper",
    title: "Private test BNB",
    args: () => [WBNB, "Confidential BNB (HushPot test)", "cBNB"],
  },
  {
    name: "swap",
    contract: "SwapBatcher",
    title: "Swap batches",
    args: ({ hushPot, privateBnb }) => [hushPot, PRIVATE_USDC, privateBnb, PANCAKE_ROUTER],
  },
  { name: "vault", contract: "SimulatedYieldVault", title: "Test vault", args: () => [USDC] },
  {
    name: "privateShare",
    contract: "ConfidentialWrapper",
    title: "Private vault shares",
    args: ({ vault }) => [vault, "Confidential Vault Share (HushPot test)", "chpUSDC"],
  },
  {
    name: "earn",
    contract: "EarnBatcher",
    title: "Earn batches",
    args: ({ hushPot, privateShare }) => [hushPot, PRIVATE_USDC, privateShare],
  },
];

export const TOTAL = PLAN.length;

export function nextDeployment(done) {
  const index = PLAN.findIndex(({ name }) => !done[name]);
  const step = PLAN[index];
  if (!step) return null;
  const file = new URL(`../../contracts/out/${step.contract}.sol/${step.contract}.json`, import.meta.url);
  const { abi, bytecode } = JSON.parse(readFileSync(file, "utf8"));
  const data = encodeDeployData({ abi, bytecode: bytecode.object, args: step.args(done) });
  return { name: step.name, title: step.title, position: index + 1, data };
}
