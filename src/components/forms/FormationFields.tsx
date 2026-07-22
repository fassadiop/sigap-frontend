"use client";

import { UseFormReturn } from "react-hook-form";

import { Input, Textarea } from "@/components/ui";

import type { EvenementFormData } from "@/schemas/evenement.schema";

interface FormationFieldsProps {
  form: UseFormReturn<EvenementFormData>;
}

export default function FormationFields({
  form,
}: FormationFieldsProps) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      <div>
        <label
          htmlFor="type_formation"
          className="mb-2 block text-sm font-medium"
        >
          Type de formation
        </label>
        <Input
          id="type_formation"
          {...form.register("formation.type_formation", {
            valueAsNumber: true,
          })}
        />
      </div>

      <div>
        <label
          htmlFor="intitule"
          className="mb-2 block text-sm font-medium"
        >
          Intitulé
        </label>
        <Input
          id="intitule"
          {...form.register("formation.intitule")}
        />
      </div>

      <div>
        <label
          htmlFor="organisme"
          className="mb-2 block text-sm font-medium"
        >
          Organisme
        </label>
        <Input
          id="organisme"
          {...form.register("formation.organisme")}
        />
      </div>

      <div>
        <label
          htmlFor="date_fin_prevue"
          className="mb-2 block text-sm font-medium"
        >
          Date de fin prévue
        </label>
        <Input
          id="date_fin_prevue"
          type="date"
          {...form.register("formation.date_fin_prevue")}
        />
      </div>

      <div className="md:col-span-2">
        <label
          htmlFor="observations"
          className="mb-2 block text-sm font-medium"
        >
          Observations
        </label>
        <Textarea
          id="observations"
          {...form.register("formation.observations")}
        />
      </div>
    </div>
  );
}