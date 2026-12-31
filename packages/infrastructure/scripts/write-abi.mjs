import { readFileSync, writeFileSync } from "node:fs";

const CONTRACTS = { hushPotAbi: "HushPot", flowBatcherAbi: "FlowBatcher", confidentialWrapperAbi: "ConfidentialWrapper", testUsdcAbi: "TestUsdc" };
const here = new URL(".", import.meta.url);

for (const [name, contract] of Object.entries(CONTRACTS)) {
  const artifact = JSON.parse(readFileSync(new URL(`../../contracts/out/${contract}.sol/${contract}.json`, here), "utf8"));
  const file = contract.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase();
  writeFileSync(new URL(`../src/abi/${file}.ts`, here), `export const ${name} = ${JSON.stringify(artifact.abi)} as const;\n`);
}
