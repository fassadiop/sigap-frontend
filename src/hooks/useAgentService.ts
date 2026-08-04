import { AgentService } from "@/services/agent.service";

export function useAgentService() {
  return {
    searchAgents: AgentService.searchAgents,
    getAgent: AgentService.getAgent,
    getCV: AgentService.getCV,
    getConges: AgentService.getConges,
    getAbsences: AgentService.getAbsences,
    getDocuments: AgentService.getDocuments,
  };
}