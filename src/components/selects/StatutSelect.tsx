"use client";

import BaseSelect from "./BaseSelect";

import { useStatutsAgents } from "@/hooks/useStatutsAgents";

interface StatutSelectProps {
  id?: string;
  name?: string;
  value?: number | null;
  disabled?: boolean;
  onChange?: (value: number | null) => void;
}

export default function StatutSelect({
  id = "statut",
  name = "statut",
  value,
  disabled = false,
  onChange,
}: StatutSelectProps) {
  const { data, isLoading } = useStatutsAgents();

  const options =
  data?.map((item) => ({
    value: item.id,
    label: `${item.code} - ${item.libelle}`,
  })) ?? [];

  return (
    <BaseSelect
      id={id}
      name={name}
      value={value}
      options={options}
      placeholder="Sélectionner un statut"
      disabled={disabled}
      isLoading={isLoading}
      onChange={onChange}
    />
  );
}