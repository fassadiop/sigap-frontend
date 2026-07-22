import { useQuery } from "@tanstack/react-query";
import { AgentService } from "@/services/agent.service";

export function useAgent(agentId: number) {
  return useQuery({
    queryKey: ["agents", agentId],
    queryFn: () => AgentService.getAgent(agentId),
    enabled: !!agentId,
  });
}