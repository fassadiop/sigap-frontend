"use client";

import BaseSelect from "./BaseSelect";

import { useHierarchies } from "@/hooks/useHierarchie";

interface HierarchieSelectProps {
  id?: string;
  name?: string;
  value?: number | null;
  disabled?: boolean;
  onChange?: (value: number | null) => void;
}

export default function HierarchieSelect({
  id = "hierarchie",
  name = "hierarchie",
  value,
  disabled = false,
  onChange,
}: HierarchieSelectProps) {
  const { data, isLoading } = useHierarchies({
    page_size: 1000,
  });

  const options =
    data?.results.map((hierarchie) => ({
      value: hierarchie.id,
      label: `${hierarchie.code} - ${hierarchie.libelle}`,
    })) ?? [];

  return (
    <BaseSelect
      id={id}
      name={name}
      value={value}
      options={options}
      placeholder="Sélectionner une hiérarchie"
      disabled={disabled}
      isLoading={isLoading}
      onChange={onChange}
    />
  );
}