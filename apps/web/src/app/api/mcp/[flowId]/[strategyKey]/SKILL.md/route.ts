import { agentAccess } from "@/composition/agent-access";

export async function GET(request: Request, { params }: RouteContext<"/api/mcp/[flowId]/[strategyKey]/SKILL.md">) {
  return agentAccess.describeSkill(request, await params);
}
