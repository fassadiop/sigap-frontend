"use client";

import { UseFormReturn } from "react-hook-form";

import { Input } from "@/components/ui";

import type { EvenementFormData } from "@/schemas/evenement.schema";

interface FinInterimFieldsProps {
  form: UseFormReturn<EvenementFormData>;
}

export default function FinInterimFields({
  form,
}: FinInterimFieldsProps) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      <div>
        <label
          htmlFor="interim"
          className="mb-2 block text-sm font-medium"
        >
          Intérim concerné
        </label>
        <Input
          id="interim"
          type="number"
          {...form.register("fin_interim.interim", {
            valueAsNumber: true,
          })}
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
          {...form.register("fin_interim.date_fin")}
        />
      </div>
    </div>
  );
}