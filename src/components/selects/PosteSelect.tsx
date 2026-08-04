"use client";

import BaseSelect from "./BaseSelect";

import { usePostes } from "@/hooks/usePoste";

interface PosteSelectProps {
  id?: string;
  name?: string;
  value?: number | null;
  uniteId?: number | null;
  disabled?: boolean;
  onChange?: (value: number | null) => void;
}

export default function PosteSelect({
  id = "poste",
  name = "poste",
  value,
  uniteId,
  disabled = false,
  onChange,
}: PosteSelectProps) {
  const { data, isLoading } = usePostes(
    uniteId
    ? {
        unite: uniteId,
        page_size: 1000,
      }
    : undefined
  );

  const options =
    data?.results.map((poste) => ({
      value: poste.id,
      label: `${poste.code} - ${poste.libelle}`,
    })) ?? [];

  return (
    <BaseSelect
      id={id}
      name={name}
      value={value}
      options={options}
      placeholder="Sélectionner un poste"
      disabled={disabled || !uniteId}
      isLoading={isLoading}
      onChange={onChange}
    />
  );
}