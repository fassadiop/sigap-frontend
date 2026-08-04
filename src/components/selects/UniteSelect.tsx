"use client";

import BaseSelect from "./BaseSelect";

import { useUnites } from "@/hooks/useUnite";

interface UniteSelectProps {
  id?: string;
  name?: string;
  value?: number | null;
  structureId?: number | null;
  disabled?: boolean;
  onChange?: (value: number | null) => void;
}

export default function UniteSelect({
  id = "unite",
  name = "unite",
  value,
  structureId,
  disabled = false,
  onChange,
}: UniteSelectProps) {
  const { data, isLoading } = useUnites(
    structureId
      ? { structure: structureId,
        page_size: 1000,
       }
      : undefined
  );

  const options =
    data?.results.map((unite) => ({
      value: unite.id,
      label: `${unite.code} - ${unite.nom}`,
    })) ?? [];

  return (
    <BaseSelect
      id={id}
      name={name}
      value={value}
      options={options}
      placeholder="Sélectionner une unité"
      disabled={disabled || !structureId}
      isLoading={isLoading}
      onChange={onChange}
    />
  );
}