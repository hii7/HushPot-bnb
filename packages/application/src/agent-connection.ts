export type AgentConnection = {
  url: string;
  skillUrl: string;
  serverName: string;
  config: string;
  command: string;
};

export function describeAgentConnection(origin: string, flowId: number): AgentConnection {
  const serverName = `hushpot-flow-${flowId}`;
  const url = `${origin}/api/mcp/${flowId}`;
  return {
    url,
    skillUrl: `${url}/SKILL.md`,
    serverName,
    config: JSON.stringify({ mcpServers: { [serverName]: { type: "http", url } } }, null, 2),
    command: `claude mcp add --transport http ${serverName} ${url}`,
  };
}
