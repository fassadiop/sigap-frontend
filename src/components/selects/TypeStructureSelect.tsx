"use client";

import BaseSelect from "./BaseSelect";

import { useTypeStructures } from "@/hooks/useTypeStructure";

interface TypeStructureSelectProps {
  id?: string;
  name?: string;
  value?: number | null;
  disabled?: boolean;
  onChange?: (value: number | null) => void;
}

export default function TypeStructureSelect({
  id = "type_structure",
  name = "type_structure",
  value,
  disabled = false,
  onChange,
}: TypeStructureSelectProps) {
  const { data, isLoading } =
    useTypeStructures({
      page_size: 1000,
    });

  const options =
    data?.results.map((item) => ({
      value: item.id,
      label: `${item.code} - ${item.libelle}`,
    })) ?? [];

  return (
    <BaseSelect
      id={id}
      name={name}
      value={value}
      options={options}
      placeholder="Sélectionner un type de structure"
      disabled={disabled}
      isLoading={isLoading}
      onChange={onChange}
    />
  );
}