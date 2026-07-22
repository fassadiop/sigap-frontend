"use client";

import {
  Control,
  Controller,
  FieldValues,
  Path,
} from "react-hook-form";

import TypeDocumentSelect from "./TypeDocumentSelect";

interface ActeAdministratifFieldsProps<T extends FieldValues> {
  control: Control<T>;
}

export default function ActeAdministratifFields<
  T extends FieldValues
>({
  control,
}: ActeAdministratifFieldsProps<T>) {
  return (
    <>
      <Controller
        name={"type_document" as Path<T>}
        control={control}
        render={({ field }) => (
          <TypeDocumentSelect
            value={field.value as number | null}
            onChange={field.onChange}
          />
        )}
      />

      <Controller
        name={"reference_acte" as Path<T>}
        control={control}
        render={({ field }) => (
          <input
            type="text"
            placeholder="Référence de l'acte"
            className="w-full rounded-md border px-3 py-2"
            {...field}
            value={field.value ?? ""}
          />
        )}
      />

      <Controller
        name={"date_acte" as Path<T>}
        control={control}
        render={({ field }) => (
          <input
            type="date"
            className="w-full rounded-md border px-3 py-2"
            {...field}
            value={field.value ?? ""}
          />
        )}
      />

      <Controller
        name={"autorite_signataire" as Path<T>}
        control={control}
        render={({ field }) => (
          <input
            type="text"
            placeholder="Autorité signataire"
            className="w-full rounded-md border px-3 py-2"
            {...field}
            value={field.value ?? ""}
          />
        )}
      />

      <Controller
        name={"objet" as Path<T>}
        control={control}
        render={({ field }) => (
          <input
            type="text"
            placeholder="Objet"
            className="w-full rounded-md border px-3 py-2"
            {...field}
            value={field.value ?? ""}
          />
        )}
      />

      <Controller
        name={"description" as Path<T>}
        control={control}
        render={({ field }) => (
          <textarea
            rows={3}
            placeholder="Description"
            className="w-full rounded-md border px-3 py-2"
            {...field}
            value={field.value ?? ""}
          />
        )}
      />

      <Controller
        name={"observation" as Path<T>}
        control={control}
        render={({ field }) => (
          <textarea
            rows={3}
            placeholder="Observation"
            className="w-full rounded-md border px-3 py-2"
            {...field}
            value={field.value ?? ""}
          />
        )}
      />
    </>
  );
}