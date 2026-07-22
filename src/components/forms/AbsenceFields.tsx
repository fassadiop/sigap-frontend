"use client";

import { UseFormReturn } from "react-hook-form";

import { Input } from "@/components/ui";

import type { EvenementFormData } from "@/schemas/evenement.schema";
import TypeAbsenceSelect from "../selects/TypeAbsenceSelect";

interface AbsenceFieldsProps {
  form: UseFormReturn<EvenementFormData>;
}

export default function AbsenceFields({
  form,
}: AbsenceFieldsProps) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      <div>
        <label
          htmlFor="absence.type_absence"
          className="mb-2 block text-sm font-medium"
        >
          Type d'absence
        </label>

        <TypeAbsenceSelect
          value={form.watch("absence.type_absence") ?? null}
          onChange={(value) =>
            form.setValue(
              "absence.type_absence",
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
          htmlFor="absence.date_debut"
          className="mb-2 block text-sm font-medium"
        >
          Date de début
        </label>

        <Input
          id="absence.date_debut"
          type="date"
          {...form.register("absence.date_debut")}
        />
      </div>

      <div>
        <label
          htmlFor="absence.date_fin"
          className="mb-2 block text-sm font-medium"
        >
          Date de fin
        </label>

        <Input
          id="absence.date_fin"
          type="date"
          {...form.register("absence.date_fin")}
        />
      </div>

      <div>
        <label
          htmlFor="absence.nombre_jours"
          className="mb-2 block text-sm font-medium"
        >
          Nombre de jours
        </label>

        <Input
          id="absence.nombre_jours"
          type="number"
          {...form.register("absence.nombre_jours", {
            valueAsNumber: true,
          })}
        />
      </div>

      <div>
        <label
          htmlFor="absence.jours_deductibles"
          className="mb-2 block text-sm font-medium"
        >
          Jours déductibles
        </label>

        <Input
          id="absence.jours_deductibles"
          type="number"
          {...form.register("absence.jours_deductibles", {
            valueAsNumber: true,
          })}
        />
      </div>

      <div className="md:col-span-2">
        <label
          htmlFor="absence.motif"
          className="mb-2 block text-sm font-medium"
        >
          Motif
        </label>

        <Input
          id="absence.motif"
          {...form.register("absence.motif")}
        />
      </div>
    </div>
  );
}