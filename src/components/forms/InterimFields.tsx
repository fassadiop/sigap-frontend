"use client";

import { UseFormReturn } from "react-hook-form";

import { PosteSelect } from "@/components/selects";

import { Input } from "@/components/ui";

import type { EvenementFormData } from "@/schemas/evenement.schema";

interface InterimFieldsProps {
  form: UseFormReturn<EvenementFormData>;
}

export default function InterimFields({
  form,
}: InterimFieldsProps) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      <div>
        <label className="mb-2 block text-sm font-medium">
          Poste
        </label>
        <PosteSelect
          value={form.watch("interim.poste")}
          onChange={(value) =>
            form.setValue("interim.poste", value ?? 0)
          }
        />
      </div>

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
          {...form.register("interim.date_debut")}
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
          {...form.register("interim.date_fin")}
        />
      </div>
    </div>
  );
}