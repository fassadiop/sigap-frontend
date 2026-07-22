"use client";

import BaseSelect from "./BaseSelect";
import type { ReferentielItem } from "@/services/referentiel.service";
import { usePositionsAdministratives } from "@/hooks/usePositionsAdministratives";

interface PositionAdministrativeSelectProps {
  id?: string;
  name?: string;
  value?: number | null;
  disabled?: boolean;
  onChange?: (value: number | null) => void;
}

export default function PositionAdministrativeSelect({
  id = "position_administrative",
  name = "position_administrative",
  value,
  disabled = false,
  onChange,
}: PositionAdministrativeSelectProps) {
  const { data, isLoading } = usePositionsAdministratives();

  const options =
  data?.map((position: ReferentielItem) => ({
    value: position.id,
    label: `${position.code} - ${position.libelle}`,
  })) ?? [];

  return (
    <BaseSelect
      id={id}
      name={name}
      value={value}
      options={options}
      placeholder="Sélectionner une position administrative"
      disabled={disabled}
      isLoading={isLoading}
      onChange={onChange}
    />
  );
}