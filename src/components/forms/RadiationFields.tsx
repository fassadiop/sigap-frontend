"use client";

import { UseFormReturn } from "react-hook-form";

import { Input } from "@/components/ui";

import type { EvenementFormData } from "@/schemas/evenement.schema";

interface RadiationFieldsProps {
  form: UseFormReturn<EvenementFormData>;
}

export default function RadiationFields({
  form,
}: RadiationFieldsProps) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      <div>
        <label
          htmlFor="motif"
          className="mb-2 block text-sm font-medium"
        >
          Motif de la radiation
        </label>
        <Input
          id="motif"
          {...form.register("radiation.motif")}
        />
      </div>

      <div>
        <label
          htmlFor="date_cessation_service"
          className="mb-2 block text-sm font-medium"
        >
          Date de cessation de service
        </label>
        <Input
          id="date_cessation_service"
          type="date"
          {...form.register("radiation.date_cessation_service")}
        />
      </div>
    </div>
  );
}