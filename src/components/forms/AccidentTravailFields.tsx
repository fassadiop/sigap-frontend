"use client";

import { UseFormReturn } from "react-hook-form";

import {
  Input,
  Textarea,
} from "@/components/ui";

import type { EvenementFormData }
  from "@/schemas/evenement.schema";

interface AccidentTravailFieldsProps {
  form: UseFormReturn<EvenementFormData>;
}

export default function AccidentTravailFields({
  form,
}: AccidentTravailFieldsProps) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

      <div>
        <label className="mb-2 block text-sm font-medium">
          Date de l'accident
        </label>

        <Input
          type="date"
          {...form.register(
            "accident_travail.date_accident"
          )}
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium">
          Lieu de l'accident
        </label>

        <Input
          {...form.register(
            "accident_travail.lieu_accident"
          )}
        />
      </div>

      <div className="md:col-span-2">
        <label className="mb-2 block text-sm font-medium">
          Circonstances
        </label>

        <Textarea
          rows={4}
          {...form.register(
            "accident_travail.circonstances"
          )}
        />
      </div>

      <div className="md:col-span-2">
        <label className="mb-2 block text-sm font-medium">
          Conséquences
        </label>

        <Textarea
          rows={4}
          {...form.register(
            "accident_travail.consequences"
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
            "accident_travail.observation"
          )}
        />
      </div>

    </div>
  );
}