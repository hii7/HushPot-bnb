import { agentAccess } from "@/composition/agent-access";

export const maxDuration = 60;

export async function POST(request: Request, { params }: RouteContext<"/api/mcp/[flowId]">) {
  const { flowId } = await params;
  return agentAccess.serve(request, flowId);
}

export { POST as GET, POST as DELETE };
