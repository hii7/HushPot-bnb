import { agentAccess } from "@/composition/agent-access";

export const maxDuration = 60;

export async function POST(request: Request, { params }: RouteContext<"/api/mcp/[flowId]/[strategyKey]">) {
  return agentAccess.serve(request, await params);
}

export { POST as GET, POST as DELETE };
