import { useQuery } from "@tanstack/react-query";

import { AgentService } from "@/services/agent.service";

export function useAgentDossierMedical(
    agentId: number
) {
    return useQuery({
        queryKey: ["agent-dossier-medical", agentId],

        queryFn: () =>
            AgentService.getDossierMedical(agentId),

        enabled: !!agentId,
    });
}