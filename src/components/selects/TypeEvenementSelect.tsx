"use client";

import { useMemo } from "react";

import BaseSelect from "./BaseSelect";

import { useTypeEvenements } from "@/features/referentiels/hooks/useTypeEvenements";

interface TypeEvenementSelectProps {
  value: number | null;
  onChange: (value: number | null) => void;
}

export default function TypeEvenementSelect({
  value,
  onChange,
}: TypeEvenementSelectProps) {
  const { data, isLoading } = useTypeEvenements();

  const options = useMemo(
    () =>
      (data ?? []).map((type) => ({
        value: type.id,
        label: type.libelle,
      })),
    [data]
  );

  return (
    <BaseSelect
      value={value}
      onChange={onChange}
      options={options}
      placeholder="Sélectionner un type d'événement"
      isLoading={isLoading}
    />
  );
}