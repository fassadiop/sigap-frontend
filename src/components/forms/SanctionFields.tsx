"use client";

import { UseFormReturn } from "react-hook-form";

import { Input } from "@/components/ui";

import type { EvenementFormData } from "@/schemas/evenement.schema";

interface SanctionFieldsProps {
  form: UseFormReturn<EvenementFormData>;
}

export default function SanctionFields({
  form,
}: SanctionFieldsProps) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      <div>
        <label
          htmlFor="type_sanction"
          className="mb-2 block text-sm font-medium"
        >
          Type de sanction
        </label>
        <Input
          id="type_sanction"
          {...form.register("sanction.type_sanction")}
        />
      </div>

      <div>
        <label
          htmlFor="duree"
          className="mb-2 block text-sm font-medium"
        >
          Durée
        </label>
        <Input
          id="duree"
          type="number"
          {...form.register("sanction.duree", {
            valueAsNumber: true,
          })}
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
          {...form.register("sanction.motif")}
        />
      </div>
    </div>
  );
}