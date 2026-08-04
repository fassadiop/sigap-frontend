"use client";

import BaseSelect from "./BaseSelect";

import { useStructures } from "@/hooks/useStructure";

interface StructureSelectProps {
  id?: string;
  name?: string;
  value?: number | null;
  parentId?: number | null;
  disabled?: boolean;
  onChange?: (value: number | null) => void;
}

export default function StructureSelect({
  id = "structure",
  name = "structure",
  value,
  parentId = null,
  disabled = false,
  onChange,
}: StructureSelectProps) {
  const { data, isLoading } = useStructures(
    parentId !== null
      ? { parent: parentId }
      : undefined
  );

  const options =
    data?.results.map((structure) => ({
      value: structure.id,
      label: `${structure.code} - ${structure.nom}`,
    })) ?? [];

  return (
    <BaseSelect
      id={id}
      name={name}
      value={value}
      options={options}
      placeholder="Sélectionner une structure"
      disabled={disabled}
      isLoading={isLoading}
      onChange={onChange}
    />
  );
}