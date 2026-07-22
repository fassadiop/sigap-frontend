import { useQuery } from "@tanstack/react-query";

import { AgentService } from "@/services/agent.service";

export function useAgentDocuments(agentId: number) {
  return useQuery({
    queryKey: ["agents", agentId, "documents"],
    queryFn: () => AgentService.getDocuments(agentId),
    enabled: agentId > 0,
  });
}