"use client";

import { UseFormReturn } from "react-hook-form";

import {
  CorpsSelect,
  GradeSelect,
  ClasseSelect,
  EchelonSelect,
} from "@/components/selects";

import type { EvenementFormData } from "@/schemas/evenement.schema";

interface ReclassementFieldsProps {
  form: UseFormReturn<EvenementFormData>;
}

export default function ReclassementFields({
  form,
}: ReclassementFieldsProps) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      <div>
        <label className="mb-2 block text-sm font-medium">
          Corps
        </label>
        <CorpsSelect
          value={form.watch("reclassement.corps")}
          onChange={(value) =>
            form.setValue("reclassement.corps", value ?? 0)
          }
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium">
          Grade
        </label>
        <GradeSelect
          value={form.watch("reclassement.grade")}
          onChange={(value) =>
            form.setValue("reclassement.grade", value ?? 0)
          }
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium">
          Classe
        </label>
        <ClasseSelect
          value={form.watch("reclassement.classe")}
          onChange={(value) =>
            form.setValue("reclassement.classe", value ?? 0)
          }
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium">
          Échelon
        </label>
        <EchelonSelect
          value={form.watch("reclassement.echelon")}
          onChange={(value) =>
            form.setValue("reclassement.echelon", value ?? 0)
          }
        />
      </div>
    </div>
  );
}