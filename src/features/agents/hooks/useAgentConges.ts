import { useQuery } from "@tanstack/react-query";
import { AgentService } from "@/services/agent.service";

export function useAgentConges(agentId: number) {
  return useQuery({
    queryKey: ["agents", agentId, "conges"],
    queryFn: () => AgentService.getConges(agentId),
    enabled: agentId > 0,
  });
}