import { createAgentAccess, resolveDeployment } from "@hushpot/infrastructure/agent";

export const agentAccess = createAgentAccess(resolveDeployment(process.env.NEXT_PUBLIC_HUSHPOT_DEPLOYMENT));
