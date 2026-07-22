import { useQuery } from "@tanstack/react-query";
import { AgentService } from "@/services/agent.service";

export function useAgents(
  search?: string,
  page = 1
) {
  return useQuery({
    queryKey: ["agents", { search, page }],
    queryFn: () =>
      AgentService.getAgents(
        search,
        page
      ),
  });
}