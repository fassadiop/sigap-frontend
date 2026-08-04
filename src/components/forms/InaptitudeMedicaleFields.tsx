// src/components/forms/InaptitudeMedicaleFields.tsx

"use client";

import { UseFormReturn } from "react-hook-form";

import {
  Input,
  Textarea,
} from "@/components/ui";

import TypeInaptitudeMedicaleSelect from "../selects/TypeInaptitudeMedicaleSelect";

import type { EvenementFormData }
  from "@/schemas/evenement.schema";

interface InaptitudeMedicaleFieldsProps {
  form: UseFormReturn<EvenementFormData>;
}

export default function InaptitudeMedicaleFields({
  form,
}: InaptitudeMedicaleFieldsProps) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

      <div>
        <label className="mb-2 block text-sm font-medium">
          Type d'inaptitude
        </label>

        <TypeInaptitudeMedicaleSelect
          value={
            form.watch(
              "inaptitude_medicale.type_inaptitude"
            ) ?? null
          }
          onChange={(value) =>
            form.setValue(
              "inaptitude_medicale.type_inaptitude",
              value ?? 0,
              {
                shouldDirty: true,
                shouldValidate: true,
              }
            )
          }
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium">
          Date de début
        </label>

        <Input
          type="date"
          {...form.register(
            "inaptitude_medicale.date_effet"
          )}
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium">
          Date de fin
        </label>

        <Input
          type="date"
          {...form.register(
            "inaptitude_medicale.date_fin"
          )}
        />
      </div>

      <div className="md:col-span-2">
        <label className="mb-2 block text-sm font-medium">
          Observation
        </label>

        <Textarea
          rows={4}
          {...form.register(
            "inaptitude_medicale.observation"
          )}
        />
      </div>

    </div>
  );
}