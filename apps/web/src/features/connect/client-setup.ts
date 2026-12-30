import type { AgentConnection } from "@hushpot/application";
import { BRANDS, type BrandName } from "@/shared/brand/brands";

export type ClientSetup = { instruction: string; text: string; copyLabel: string };

type SetupGuide = (connection: AgentConnection) => ClientSetup;

const CLIENT_NAMES: Partial<Record<BrandName, string>> = { claude: "Claude Code" };

function terminalCommand(text: string): ClientSetup {
  return { instruction: "Run this command in your project folder.", text, copyLabel: "Copy command" };
}

const GUIDES: Partial<Record<BrandName, SetupGuide>> = {
  claude: ({ command }) => terminalCommand(command),
  opencode: ({ serverName, url }) => terminalCommand(`opencode mcp add ${serverName} --url ${url}`),
  windsurf: ({ serverName, url }) => ({
    instruction: "In the Cascade MCP menu, open the MCP config file and add this server.",
    text: JSON.stringify({ mcpServers: { [serverName]: { serverUrl: url } } }, null, 2),
    copyLabel: "Copy config",
  }),
};

export function clientName(client: BrandName): string {
  return CLIENT_NAMES[client] ?? BRANDS[client].label;
}

export function describeClientSetup(client: BrandName, connection: AgentConnection): ClientSetup {
  const guide = GUIDES[client];
  if (guide) return guide(connection);
  return {
    instruction: `In ${clientName(client)}, add as a remote MCP server with this URL.`,
    text: connection.url,
    copyLabel: "Copy URL",
  };
}
