import { useQuery } from "@tanstack/react-query";
import { AgentService } from "@/services/agent.service";

export function useAgents(
  search = "",
  page = 1,
  pageSize?: number
) {
  return useQuery({
    queryKey: [
      "agents",
      {
        search,
        page,
        pageSize,
      },
    ],

    queryFn: () =>
      AgentService.getAgents(
        search,
        page,
        pageSize
      ),
  });
}