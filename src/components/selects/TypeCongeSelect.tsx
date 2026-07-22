"use client";

import { useMemo } from "react";

import BaseSelect from "./BaseSelect";

import { useTypeConges } from "@/features/referentiels/hooks/useTypeConges";

interface TypeCongeSelectProps {
  value: number | null;
  onChange: (value: number | null) => void;
}

export default function TypeCongeSelect({
  value,
  onChange,
}: TypeCongeSelectProps) {
  const { data, isLoading } = useTypeConges();

  console.log("Types de congé :", data);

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
      placeholder="Sélectionner un type de congé"
      isLoading={isLoading}
    />
  );
}