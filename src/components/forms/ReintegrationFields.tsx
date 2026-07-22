"use client";

import { UseFormReturn } from "react-hook-form";

import { Input, Textarea } from "@/components/ui";

import type { EvenementFormData } from "@/schemas/evenement.schema";

interface ReintegrationFieldsProps {
  form: UseFormReturn<EvenementFormData>;
}

export default function ReintegrationFields({
  form,
}: ReintegrationFieldsProps) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      <div>
        <label
          htmlFor="evenement"
          className="mb-2 block text-sm font-medium"
        >
          Événement d'origine
        </label>
        <Input
          id="evenement"
          {...form.register("reintegration.evenement")}
        />
      </div>

      <div>
        <label
          htmlFor="motif"
          className="mb-2 block text-sm font-medium"
        >
          Motif
        </label>
        <Input
          id="motif"
          type="date"
          {...form.register("reintegration.motif")}
        />
      </div>

      <div>
        <label
          htmlFor="date_reintegration"
          className="mb-2 block text-sm font-medium"
        >
          Date de réintégration
        </label>
        <Input
          id="date_reintegration"
          type="date"
          {...form.register("reintegration.date_reintegration")}
        />
      </div>

    </div>
  );
}