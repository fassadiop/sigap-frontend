"use client";

import BaseSelect from "./BaseSelect";

import { useEchelons } from "@/hooks/useEchelon";

interface EchelonSelectProps {
  id?: string;
  name?: string;
  value?: number | null;
  disabled?: boolean;
  onChange?: (value: number | null) => void;
}

export default function EchelonSelect({
  id = "echelon",
  name = "echelon",
  value,
  disabled = false,
  onChange,
}: EchelonSelectProps) {
  const { data, isLoading } = useEchelons();

  const options =
    data?.results.map((echelon) => ({
      value: echelon.id,
      label: `${echelon.code} - ${echelon.libelle}`,
    })) ?? [];

  return (
    <BaseSelect
      id={id}
      name={name}
      value={value}
      options={options}
      placeholder="Sélectionner un échelon"
      disabled={disabled}
      isLoading={isLoading}
      onChange={onChange}
    />
  );
}