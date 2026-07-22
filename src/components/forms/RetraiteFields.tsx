"use client";

import { UseFormReturn } from "react-hook-form";

import { Input } from "@/components/ui";

import type { EvenementFormData } from "@/schemas/evenement.schema";

interface RetraiteFieldsProps {
  form: UseFormReturn<EvenementFormData>;
}

export default function RetraiteFields({
  form,
}: RetraiteFieldsProps) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      <div>
        <label
          htmlFor="type_retraite"
          className="mb-2 block text-sm font-medium"
        >
          Type de retraite
        </label>
        <Input
          id="type_retraite"
          {...form.register("retraite.type_retraite")}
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
          {...form.register("retraite.date_cessation_service")}
        />
      </div>
    </div>
  );
}