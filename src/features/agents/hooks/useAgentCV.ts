import { useQuery } from "@tanstack/react-query";
import { AgentService } from "@/services/agent.service";

export function useAgentCV(agentId: number) {
  return useQuery({
    queryKey: ["agents", agentId, "cv"],
    queryFn: () => AgentService.getCV(agentId),
    enabled: agentId > 0,
  });
}