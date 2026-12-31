import { createMcpHandler } from "@modelcontextprotocol/server";
import { createReader } from "../chain";
import { ChainFlows } from "../chain-flows";
import type { Deployment } from "../deployments";
import { FlowAgent, type Answer } from "./flow-agent";
import { createFlowServer, type FlowTools } from "./flow-server";
import { RunEncoder } from "./run-encoder";
import { writeSkillDocument } from "./skill-document";

const MAX_REQUEST_BYTES = 64 * 1024;
const FLOW_ID = /^[1-9]\d{0,14}$/;

export type AgentAccess = {
  serve: (request: Request, flowId: string) => Promise<Response>;
  describeSkill: (request: Request, flowId: string) => Promise<Response>;
};

function unavailable(problem: string): FlowTools {
  const refuse = async (): Promise<Answer<never>> => ({ ok: false, problem });
  return { preview: refuse, run: refuse, status: refuse };
}

type Connection = { chain: ChainFlows; toolsFor: (flowId: number, origin: string) => FlowTools };

function connect(deployment: Deployment): Connection {
  const reader = createReader(deployment);
  const encoder = new RunEncoder(deployment, reader);
  const chain = new ChainFlows(
    deployment,
    reader,
    { read: () => null, save: () => undefined },
    { open: async () => ({ ok: false, error: "no-wallet" }) },
  );
  return { chain, toolsFor: (flowId, origin) => new FlowAgent(flowId, origin, deployment, chain, encoder) };
}

export function createAgentAccess(deployment: Deployment | null): AgentAccess {
  const connection = deployment && connect(deployment);

  function chooseTools(flowId: string, origin: string): FlowTools {
    if (!connection) return unavailable("HushPot is not deployed on this network yet, so this flow cannot be read or run.");
    if (!FLOW_ID.test(flowId)) return unavailable("This URL does not name a flow. Copy it again from the HushPot app.");
    return connection.toolsFor(Number(flowId), origin);
  }

  return {
    serve: (request, flowId) => {
      const tools = chooseTools(flowId, new URL(request.url).origin);
      const handler = createMcpHandler(() => createFlowServer(FLOW_ID.test(flowId) ? flowId : "unknown", tools), {
        maxRequestBodySize: MAX_REQUEST_BYTES,
      });
      return handler.fetch(request);
    },
    describeSkill: async (request, flowId) => {
      const flow = connection && FLOW_ID.test(flowId) ? await connection.chain.find(Number(flowId)) : null;
      if (!deployment || !flow) return new Response("This flow does not exist.\n", { status: 404 });
      return new Response(writeSkillDocument(flow, new URL(request.url).origin, deployment), {
        headers: { "content-type": "text/markdown; charset=utf-8" },
      });
    },
  };
}
