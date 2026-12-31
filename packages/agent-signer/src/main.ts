import { resolveDeployment } from "@hushpot/infrastructure/agent";
import { serveStdio } from "@modelcontextprotocol/server/stdio";
import { createKey, loadKey } from "./key-store";
import { RunSigner } from "./run-signer";
import { createSignerServer } from "./signer-server";

function connectSigner(): RunSigner {
  const deployment = resolveDeployment(process.env.NEXT_PUBLIC_HUSHPOT_DEPLOYMENT);
  if (!deployment) throw new Error("HushPot is not deployed on this network yet.");
  return new RunSigner(deployment, loadKey());
}

const COMMANDS: Record<string, () => void> = {
  create: () => console.log(createKey().address),
  address: () => console.log(loadKey().address),
  serve: () => void serveStdio(() => createSignerServer(connectSigner)),
};

const command = COMMANDS[process.argv[2] ?? "serve"];

try {
  if (!command) throw new Error(`Use one of: ${Object.keys(COMMANDS).join(", ")}`);
  command();
} catch (error) {
  console.error(error instanceof Error ? error.message : "Something went wrong.");
  process.exitCode = 1;
}
