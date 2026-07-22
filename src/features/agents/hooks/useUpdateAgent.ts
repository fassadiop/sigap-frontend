import {
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import {
  AgentService,
  type UpdateAgentPayload,
} from "@/services/agent.service";

export function useUpdateAgent() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      agentId,
      payload,
    }: {
      agentId: number;
      payload: UpdateAgentPayload;
    }) =>
      AgentService.updateAgent(
        agentId,
        payload
      ),

    onSuccess: (agent) => {
      queryClient.invalidateQueries({
        queryKey: ["agents"],
      });

      queryClient.invalidateQueries({
        queryKey: ["agents", agent.id],
      });

      queryClient.invalidateQueries({
        queryKey: ["agents", agent.id, "cv"],
      });
    },
  });
}