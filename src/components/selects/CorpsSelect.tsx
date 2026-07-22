// src/components/selects/CorpsSelect.tsx

"use client";

import BaseSelect from "./BaseSelect";

import { useCorps } from "@/hooks/useCorps";

interface CorpsSelectProps {
  id?: string;
  name?: string;
  value?: number | null;
  disabled?: boolean;
  onChange?: (value: number | null) => void;
}

export default function CorpsSelect({
  id = "corps",
  name = "corps",
  value,
  disabled = false,
  onChange,
}: CorpsSelectProps) {
  const { data, isLoading } = useCorps();

  const options =
    data?.results.map((corps) => ({
      value: corps.id,
      label: `${corps.code} - ${corps.libelle}`,
    })) ?? [];

  return (
    <BaseSelect
      id={id}
      name={name}
      value={value}
      options={options}
      placeholder="Sélectionner un corps"
      disabled={disabled}
      isLoading={isLoading}
      onChange={onChange}
    />
  );
}