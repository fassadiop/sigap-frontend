"use client";

import { UseFormReturn } from "react-hook-form";

import {
  Input,
  Textarea,
} from "@/components/ui";

import type { EvenementFormData }
  from "@/schemas/evenement.schema";

interface RestrictionMedicaleFieldsProps {
  form: UseFormReturn<EvenementFormData>;
}

export default function RestrictionMedicaleFields({
  form,
}: RestrictionMedicaleFieldsProps) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

      <div>
        <label className="mb-2 block text-sm font-medium">
          Date d'effet
        </label>

        <Input
          type="date"
          {...form.register(
            "restriction_medicale.date_effet"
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
            "restriction_medicale.date_fin"
          )}
        />
      </div>

      <div className="md:col-span-2">
        <label className="mb-2 block text-sm font-medium">
          Restriction médicale
        </label>

        <Textarea
          rows={4}
          {...form.register(
            "restriction_medicale.restriction"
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
            "restriction_medicale.observation"
          )}
        />
      </div>

    </div>
  );
}