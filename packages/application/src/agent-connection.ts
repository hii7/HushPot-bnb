import type { Flow } from "@hushpot/domain";

export type AgentConnection = {
  url: string;
  skillUrl: string;
  serverName: string;
  config: string;
  command: string;
};

export function describeAgentConnection(origin: string, { id, strategyKey }: Pick<Flow, "id" | "strategyKey">): AgentConnection {
  const serverName = `hushpot-flow-${id}`;
  const url = `${origin}/api/mcp/${id}/${strategyKey.replace(/^0x/, "")}`;
  return {
    url,
    skillUrl: `${url}/SKILL.md`,
    serverName,
    config: JSON.stringify({ mcpServers: { [serverName]: { type: "http", url } } }, null, 2),
    command: `claude mcp add --transport http ${serverName} ${url}`,
  };
}
