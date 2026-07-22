import { useQuery } from "@tanstack/react-query";
import { AgentService } from "@/services/agent.service";

export function useAgentAbsences(agentId: number) {
  return useQuery({
    queryKey: ["agents", agentId, "absences"],
    queryFn: () => AgentService.getAbsences(agentId),
    enabled: agentId > 0,
  });
}