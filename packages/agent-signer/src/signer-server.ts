import { McpServer, type CallToolResult } from "@modelcontextprotocol/server";
import { z } from "zod";
import type { RunSigner } from "./run-signer";

const hex = z.string().regex(/^0x[0-9a-fA-F]*$/).transform((value) => value as `0x${string}`);
const address = z.string().regex(/^0x[0-9a-fA-F]{40}$/).transform((value) => value as `0x${string}`);

const transaction = z.object({ chainId: z.number().int(), to: address, data: hex, value: hex });

function reply(text: string, isError = false): CallToolResult {
  return { content: [{ type: "text", text }], isError };
}

export function createSignerServer(signer: () => RunSigner): McpServer {
  const server = new McpServer({ name: "hushpot-signer", version: "1.0.0" });
  server.registerTool(
    "sign_and_send",
    {
      title: "Sign and send one HushPot run",
      description:
        "Signs the unsigned transaction returned by a HushPot flow's run tool with the local agent wallet and sends it. Pass all fields unchanged. It refuses anything that is not a HushPot run.",
      inputSchema: transaction,
      annotations: { destructiveHint: true, idempotentHint: false },
    },
    async (input) => {
      try {
        const { hash } = await signer().signAndSend(input);
        return reply(`Sent and confirmed: ${hash}. Use the flow's status tool to follow it.`);
      } catch (error) {
        return reply(error instanceof Error ? error.message : "The run could not be sent.", true);
      }
    },
  );
  return server;
}
