import {
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import {
  AgentService,
  type CreateAgentPayload,
} from "@/services/agent.service";

export function useCreateAgent() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (
      payload: CreateAgentPayload
    ) => AgentService.createAgent(payload),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["agents"],
      });
    },
  });
}