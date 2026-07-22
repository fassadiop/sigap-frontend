"use client";

import { UseFormReturn } from "react-hook-form";

import { Input } from "@/components/ui";

import type { EvenementFormData } from "@/schemas/evenement.schema";

interface DisponibiliteFieldsProps {
  form: UseFormReturn<EvenementFormData>;
}

export default function DisponibiliteFields({
  form,
}: DisponibiliteFieldsProps) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      <div>
        <label
          htmlFor="date_debut"
          className="mb-2 block text-sm font-medium"
        >
          Date de début
        </label>
        <Input
          id="date_debut"
          type="date"
          {...form.register("disponibilite.date_debut")}
        />
      </div>

      <div>
        <label
          htmlFor="date_fin"
          className="mb-2 block text-sm font-medium"
        >
          Date de fin
        </label>
        <Input
          id="date_fin"
          type="date"
          {...form.register("disponibilite.date_fin")}
        />
      </div>

      <div className="md:col-span-2">
        <label
          htmlFor="motif"
          className="mb-2 block text-sm font-medium"
        >
          Motif
        </label>
        <Input
          id="motif"
          {...form.register("disponibilite.motif")}
        />
      </div>
    </div>
  );
}