"use client";

import {
  Control,
  Controller,
  FieldValues,
  Path,
} from "react-hook-form";

import DateField from "@/components/forms/DateField";
import FormField from "@/components/forms/FormField";
import TextAreaField from "@/components/forms/TextAreaField";
import TextField from "@/components/forms/TextField";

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
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      {/* Type de document */}
      <Controller
        name={"type_document" as Path<T>}
        control={control}
        render={({ field, fieldState }) => (
          <FormField
            label="Type de document"
            required
            error={fieldState.error?.message}
          >
            <TypeDocumentSelect
              value={field.value as number | null}
              onChange={field.onChange}
            />
          </FormField>
        )}
      />

      {/* Référence */}
      <Controller
        name={"reference_acte" as Path<T>}
        control={control}
        render={({ field, fieldState }) => (
          <TextField
            id="reference_acte"
            label="Référence de l'acte"
            required
            placeholder="Ex : Arrêté n°2026-015"
            error={fieldState.error?.message}
            {...field}
            value={field.value ?? ""}
          />
        )}
      />

      {/* Date */}
      <Controller
        name={"date_acte" as Path<T>}
        control={control}
        render={({ field, fieldState }) => (
          <DateField
            id="date_acte"
            label="Date de l'acte"
            required
            error={fieldState.error?.message}
            {...field}
            value={field.value ?? ""}
          />
        )}
      />

      {/* Autorité */}
      <Controller
        name={"autorite_signataire" as Path<T>}
        control={control}
        render={({ field, fieldState }) => (
          <TextField
            id="autorite_signataire"
            label="Autorité signataire"
            placeholder="Ex : Ministre de la Fonction publique"
            error={fieldState.error?.message}
            {...field}
            value={field.value ?? ""}
          />
        )}
      />

      {/* Objet */}
      <Controller
        name={"objet" as Path<T>}
        control={control}
        render={({ field, fieldState }) => (
          <TextField
            id="objet"
            label="Objet"
            className="col-span-full"
            placeholder="Objet de l'acte administratif"
            error={fieldState.error?.message}
            {...field}
            value={field.value ?? ""}
          />
        )}
      />

      {/* Description */}
      <Controller
        name={"description" as Path<T>}
        control={control}
        render={({ field, fieldState }) => (
          <TextAreaField
            id="description"
            label="Description"
            className="col-span-full"
            rows={6}
            placeholder="Décrivez le contenu de l'acte administratif..."
            helperText="Cette description permettra de contextualiser l'acte."
            error={fieldState.error?.message}
            {...field}
            value={field.value ?? ""}
          />
        )}
      />

      {/* Observations */}
      <Controller
        name={"observation" as Path<T>}
        control={control}
        render={({ field, fieldState }) => (
          <TextAreaField
            id="observation"
            label="Observations"
            className="col-span-full"
            rows={4}
            placeholder="Informations complémentaires (facultatif)..."
            error={fieldState.error?.message}
            {...field}
            value={field.value ?? ""}
          />
        )}
      />
    </div>
  );
}