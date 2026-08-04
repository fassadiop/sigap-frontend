"use client";

import AsyncAutocomplete from "@/components/ui/AsyncAutocomplete";
import { useAgentService } from "@/hooks/useAgentService";
import { Agent } from "@/services/agent.service";

interface AgentAutocompleteProps {
  value: number | null;

  selectedAgent: Agent | null;

  onChange: (agent: Agent | null) => void;

  disabled?: boolean;

  placeholder?: string;
}

export default function AgentAutocomplete({
  value,
  selectedAgent,
  onChange,
  disabled = false,
  placeholder = "Rechercher un agent...",
}: AgentAutocompleteProps) {
  const { searchAgents } = useAgentService();

  return (
    <AsyncAutocomplete<Agent>
      value={value}
      selectedItem={selectedAgent}
      onChange={onChange}
      search={searchAgents}
      placeholder={placeholder}
      disabled={disabled}
      minLength={2}
      renderItem={(agent) => (
        <>
          <span className="font-semibold">
            {agent.matricule || agent.numero_solde}
          </span>
          {" • "}
          {agent.nom} {agent.prenom}
        </>
      )}
      getDisplayValue={(agent) =>
        `${agent.matricule || agent.numero_solde} • ${agent.nom} ${agent.prenom}`
      }
    />
  );
}