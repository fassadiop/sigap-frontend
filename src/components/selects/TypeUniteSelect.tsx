"use client";

import BaseSelect from "./BaseSelect";

import { useTypeUnites } from "@/hooks/useTypeUnite";

interface TypeUniteSelectProps {
  id?: string;
  name?: string;
  value?: number | null;
  disabled?: boolean;
  onChange?: (value: number | null) => void;
}

export default function TypeUniteSelect({
  id = "type_unite",
  name = "type_unite",
  value,
  disabled = false,
  onChange,
}: TypeUniteSelectProps) {
  const { data, isLoading } = useTypeUnites({
    page_size: 1000,
  });

  const options =
    data?.results.map((typeUnite) => ({
      value: typeUnite.id,
      label: `${typeUnite.code} - ${typeUnite.libelle}`,
    })) ?? [];

  return (
    <BaseSelect
      id={id}
      name={name}
      value={value}
      options={options}
      placeholder="Sélectionner un type d'unité"
      disabled={disabled}
      isLoading={isLoading}
      onChange={onChange}
    />
  );
}