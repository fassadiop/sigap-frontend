"use client";

import { useMemo } from "react";

import BaseSelect from "./BaseSelect";

import { useTypeInaptitudeMedicales } from "@/features/referentiels/hooks/useTypeInaptitudeMedicales";

interface TypeInaptitudeMedicaleSelectProps {
  value: number | null;
  onChange: (value: number | null) => void;
}

export default function TypeInaptitudeMedicaleSelect({
  value,
  onChange,
}: TypeInaptitudeMedicaleSelectProps) {
  const { data, isLoading } =
    useTypeInaptitudeMedicales();

  console.log(
    "Types d'inaptitude médicale :",
    data
  );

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
      placeholder="Sélectionner un type d'inaptitude"
      isLoading={isLoading}
    />
  );
}