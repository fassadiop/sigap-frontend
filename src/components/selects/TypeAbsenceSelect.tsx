"use client";

import { useMemo } from "react";

import BaseSelect from "./BaseSelect";

import { useTypeAbsences } from "@/features/referentiels/hooks/useTypeAbsences";

interface TypeAbsenceSelectProps {
  value: number | null;
  onChange: (value: number | null) => void;
}

export default function TypeAbsenceSelect({
  value,
  onChange,
}: TypeAbsenceSelectProps) {
  const { data, isLoading } = useTypeAbsences();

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
      placeholder="Sélectionner un type d'absence"
      isLoading={isLoading}
    />
  );
}