"use client";

import { UseFormReturn } from "react-hook-form";

import {
  CorpsSelect,
  GradeSelect,
  ClasseSelect,
  EchelonSelect,
} from "@/components/selects";

import { Input } from "@/components/ui";

import type { EvenementFormData } from "@/schemas/evenement.schema";

interface TitularisationFieldsProps {
  form: UseFormReturn<EvenementFormData>;
}

export default function TitularisationFields({
  form,
}: TitularisationFieldsProps) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      <div>
        <label className="mb-2 block text-sm font-medium">
          Corps
        </label>
        <CorpsSelect
          value={form.watch("titularisation.corps")}
          onChange={(value) =>
            form.setValue("titularisation.corps", value ?? 0)
          }
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium">
          Grade
        </label>
        <GradeSelect
          value={form.watch("titularisation.grade")}
          onChange={(value) =>
            form.setValue("titularisation.grade", value ?? 0)
          }
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium">
          Classe
        </label>
        <ClasseSelect
          value={form.watch("titularisation.classe")}
          onChange={(value) =>
            form.setValue("titularisation.classe", value ?? 0)
          }
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium">
          Échelon
        </label>
        <EchelonSelect
          value={form.watch("titularisation.echelon")}
          onChange={(value) =>
            form.setValue("titularisation.echelon", value ?? 0)
          }
        />
      </div>
    </div>
  );
}