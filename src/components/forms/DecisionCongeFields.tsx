// src/features/evenements/components/DecisionCongeFields.tsx

"use client";

import { UseFormReturn } from "react-hook-form";

import { Input } from "@/components/ui";

import type { EvenementFormData } from "@/schemas/evenement.schema";
import TypeCongeSelect from "../selects/TypeCongeSelect";

interface DecisionCongeFieldsProps {
  form: UseFormReturn<EvenementFormData>;
}

export default function DecisionCongeFields({
  form,
}: DecisionCongeFieldsProps) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      <div>
        <label
          htmlFor="type_conge"
          className="mb-2 block text-sm font-medium"
        >
          Type de congé
        </label>

        <TypeCongeSelect
            value={form.watch("decision_conge.type_conge") ?? null}
            onChange={(value) =>
                form.setValue(
                "decision_conge.type_conge",
                value ?? 0,
                {
                    shouldDirty: true,
                    shouldValidate: true,
                }
                )
            }
        />
      </div>

      <div>
        <label
          htmlFor="nombre_jours_accordes"
          className="mb-2 block text-sm font-medium"
        >
          Nombre de jours accordés
        </label>

        <Input
          id="nombre_jours_accordes"
          type="number"
          {...form.register(
            "decision_conge.nombre_jours_accordes",
            {
              valueAsNumber: true,
            }
          )}
        />
      </div>
    </div>
  );
}