// src/components/selects/AgentSelect.tsx

"use client";

import BaseSelect from "./BaseSelect";

import { useAgents } from "@/features/agents/hooks/useAgents";

interface AgentSelectProps {
  id?: string;
  name?: string;
  value?: number | null;
  disabled?: boolean;
  onChange?: (value: number | null) => void;
}

export default function AgentSelect({
  id = "agent",
  name = "agent",
  value,
  disabled = false,
  onChange,
}: AgentSelectProps) {
  const { data, isLoading } =
  useAgents("", 1, 1000);
  
  const options =
    data?.results.map((agent) => ({
      value: agent.id,
      label: `${agent.matricule} - ${agent.prenom} ${agent.nom}`,
    })) ?? [];

  return (
    <BaseSelect
      id={id}
      name={name}
      value={value}
      options={options}
      disabled={disabled}
      isLoading={isLoading}
      placeholder="Sélectionner un agent"
      onChange={onChange}
    />
  );
}