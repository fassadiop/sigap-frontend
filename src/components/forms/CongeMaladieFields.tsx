"use client";

import { UseFormReturn } from "react-hook-form";

import { Input, Textarea } from "@/components/ui";

import type { EvenementFormData } from "@/schemas/evenement.schema";

interface CongeMaladieFieldsProps {
  form: UseFormReturn<EvenementFormData>;
}

export default function CongeMaladieFields({
  form,
}: CongeMaladieFieldsProps) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      <div>
        <label
          htmlFor="debut_conge"
          className="mb-2 block text-sm font-medium"
        >
          Date début congé
        </label>

        <Input
          id="debut_conge"
          type="date"
          {...form.register(
            "conge_maladie.debut_conge"
          )}
        />
      </div>

      <div>
        <label
          htmlFor="date_fin"
          className="mb-2 block text-sm font-medium"
        >
          Date fin congé
        </label>

        <Input
          id="date_fin"
          type="date"
          {...form.register(
            "conge_maladie.fin_conge"
          )}
        />
      </div>

      <div className="md:col-span-2">
        <label
          htmlFor="observation"
          className="mb-2 block text-sm font-medium"
        >
          Observation
        </label>

        <Textarea
          id="observation"
          rows={4}
          {...form.register(
            "conge_maladie.observation"
          )}
        />
      </div>
    </div>
  );
}