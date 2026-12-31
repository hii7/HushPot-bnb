import { agentAccess } from "@/composition/agent-access";

export async function GET(request: Request, { params }: RouteContext<"/api/mcp/[flowId]/SKILL.md">) {
  const { flowId } = await params;
  return agentAccess.describeSkill(request, flowId);
}
