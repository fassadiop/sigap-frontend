import { useQuery } from "@tanstack/react-query";

import {
  AgentCV,
  AgentService,
} from "@/services/agent.service";

export function useAgentCV(agentId: number) {
  return useQuery<AgentCV>({
    queryKey: ["agents", agentId, "cv"],
    queryFn: () => AgentService.getCV(agentId),
    enabled: agentId > 0,
  });
}