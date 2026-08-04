"use client";

import { useMemo } from "react";
import BaseSelect from "./BaseSelect";
import { useDecisionConges } from "@/features/conge/hooks/useDecisionConges";

interface DecisionCongeSelectProps {
  agentId: number;
  value: number | null;
  onChange: (value: number | null) => void;
}

export default function DecisionCongeSelect({
  agentId,
  value,
  onChange,
}: DecisionCongeSelectProps) {
  const { data, isLoading } = useDecisionConges(
    agentId
      ? { agent: agentId }
      : undefined
  );

  const options = useMemo(
    () =>
      (data ?? []).map((decision) => ({
        value: decision.id,
        label: `${decision.evenement.reference_acte} • ${decision.type_conge.libelle} • ${decision.nombre_jours_accordes} jours`,
      })),
    [data]
  );

  return (
    <BaseSelect
      value={value}
      onChange={onChange}
      options={options}
      placeholder="Sélectionner une décision de congé"
      isLoading={isLoading}
    />
  );
}