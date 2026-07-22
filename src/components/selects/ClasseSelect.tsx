"use client";

import BaseSelect from "./BaseSelect";

import { useClasses } from "@/hooks/useClasse";

interface ClasseSelectProps {
  id?: string;
  name?: string;
  value?: number | null;
  disabled?: boolean;
  onChange?: (value: number | null) => void;
}

export default function ClasseSelect({
  id = "classe",
  name = "classe",
  value,
  disabled = false,
  onChange,
}: ClasseSelectProps) {
  const { data, isLoading } = useClasses();

  const options =
    data?.results.map((classe) => ({
      value: classe.id,
      label: `${classe.code} - ${classe.libelle}`,
    })) ?? [];

  return (
    <BaseSelect
      id={id}
      name={name}
      value={value}
      options={options}
      placeholder="Sélectionner une classe"
      disabled={disabled}
      isLoading={isLoading}
      onChange={onChange}
    />
  );
}