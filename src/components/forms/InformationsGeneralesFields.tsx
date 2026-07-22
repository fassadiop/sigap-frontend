"use client";

import {
  Control,
  Controller,
  FieldValues,
  Path,
} from "react-hook-form";

import {
  AgentSelect,
} from "@/components/selects";

import TypeEvenementSelect from "@/components/selects/TypeEvenementSelect";
import StatutSelect from "@/components/selects/StatutSelect";
import PositionAdministrativeSelect from "@/components/selects/PositionAdministrativeSelect";

interface InformationsGeneralesFieldsProps<T extends FieldValues> {
  control: Control<T>;
}

export default function InformationsGeneralesFields<
  T extends FieldValues
>({
  control,
}: InformationsGeneralesFieldsProps<T>) {
  return (
    <>
      <Controller
        name={"agent" as Path<T>}
        control={control}
        render={({ field }) => (
          <AgentSelect
            value={field.value as number | null}
            onChange={field.onChange}
          />
        )}
      />

      <Controller
        name={"type_evenement" as Path<T>}
        control={control}
        render={({ field }) => (
          <TypeEvenementSelect
            value={field.value as number | null}
            onChange={field.onChange}
          />
        )}
      />

      <Controller
        name={"statut" as Path<T>}
        control={control}
        render={({ field }) => (
          <StatutSelect
            value={field.value as number | null}
            onChange={field.onChange}
          />
        )}
      />

      <Controller
        name={"position_administrative" as Path<T>}
        control={control}
        render={({ field }) => (
          <PositionAdministrativeSelect
            value={field.value as number | null}
            onChange={field.onChange}
          />
        )}
      />

      <Controller
        name={"date_effet" as Path<T>}
        control={control}
        render={({ field }) => (
          <input
            type="date"
            className="w-full rounded-md border px-3 py-2"
            {...field}
          />
        )}
      />
    </>
  );
}