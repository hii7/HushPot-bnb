import { isSealedFlow } from "@hushpot/domain";
import { createMcpHandler } from "@modelcontextprotocol/server";
import { createReader } from "../chain";
import { ChainFlows } from "../chain-flows";
import type { Deployment } from "../deployments";
import { FlowAgent, WRONG_URL, type Answer } from "./flow-agent";
import { createFlowServer, type FlowTools } from "./flow-server";
import { RunEncoder } from "./run-encoder";
import { writeSkillDocument } from "./skill-document";

const MAX_REQUEST_BYTES = 64 * 1024;
const FLOW_ID = /^[1-9]\d{0,14}$/;
const STRATEGY_KEY = /^[0-9a-f]{64}$/;

export type FlowAddress = { flowId: string; strategyKey: string };

export type AgentAccess = {
  serve: (request: Request, address: FlowAddress) => Promise<Response>;
  describeSkill: (request: Request, address: FlowAddress) => Promise<Response>;
};

type Connection = { chain: ChainFlows; encoder: RunEncoder; deployment: Deployment };

function unavailable(problem: string): FlowTools {
  const refuse = async (): Promise<Answer<never>> => ({ ok: false, problem });
  return { preview: refuse, run: refuse, status: refuse };
}

export function createAgentAccess(deployment: Deployment | null): AgentAccess {
  const reader = deployment && createReader(deployment);
  const encoder = deployment && reader && new RunEncoder(deployment, reader);

  function connect({ flowId, strategyKey }: FlowAddress): Connection | null {
    if (!deployment || !reader || !encoder || !FLOW_ID.test(flowId) || !STRATEGY_KEY.test(strategyKey)) return null;
    const chain = new ChainFlows(
      deployment,
      reader,
      { read: () => null, save: () => undefined },
      { read: () => `0x${strategyKey}`, save: () => undefined },
      { open: async () => ({ ok: false, error: "no-wallet" }) },
    );
    return { chain, encoder, deployment };
  }

  function chooseTools(address: FlowAddress, origin: string): FlowTools {
    if (!deployment) return unavailable("HushPot is not deployed on this network yet, so this flow cannot be read or run.");
    const connection = connect(address);
    if (!connection) return unavailable(WRONG_URL);
    return new FlowAgent(Number(address.flowId), origin, deployment, connection.chain, connection.encoder);
  }

  return {
    serve: (request, address) => {
      const tools = chooseTools(address, new URL(request.url).origin);
      const handler = createMcpHandler(() => createFlowServer(FLOW_ID.test(address.flowId) ? address.flowId : "unknown", tools), {
        maxRequestBodySize: MAX_REQUEST_BYTES,
      });
      return handler.fetch(request);
    },
    describeSkill: async (request, address) => {
      const connection = connect(address);
      const flow = await connection?.chain.find(Number(address.flowId), null);
      if (!connection || !flow || isSealedFlow(flow)) return new Response(`${WRONG_URL}\n`, { status: 404 });
      return new Response(writeSkillDocument(flow, new URL(request.url).origin, connection.deployment), {
        headers: { "content-type": "text/markdown; charset=utf-8" },
      });
    },
  };
}
