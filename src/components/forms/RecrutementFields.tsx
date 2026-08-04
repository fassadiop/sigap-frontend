"use client";

import { UseFormReturn } from "react-hook-form";

import {
  CorpsSelect,
  GradeSelect,
  ClasseSelect,
  EchelonSelect,
  StructureSelect,
} from "@/components/selects";

import { Input } from "@/components/ui";

import type { EvenementFormData } from "@/schemas/evenement.schema";

interface RecrutementFieldsProps {
  form: UseFormReturn<EvenementFormData>;
}

export default function RecrutementFields({
  form,
}: RecrutementFieldsProps) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      <div>
        <label className="mb-2 block text-sm font-medium">
          Corps
        </label>
        <CorpsSelect
          value={form.watch("recrutement.corps")}
          onChange={(value) =>
            form.setValue("recrutement.corps", value!, {
              shouldDirty: true,
              shouldValidate: true,
            })
          }
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium">
          Grade
        </label>
        <GradeSelect
          value={form.watch("recrutement.grade")}
          onChange={(value) =>
            form.setValue("recrutement.grade", value!, {
              shouldDirty: true,
              shouldValidate: true,
            })
          }
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium">
          Classe
        </label>
        <ClasseSelect
          value={form.watch("recrutement.classe")}
          onChange={(value) =>
            form.setValue("recrutement.classe", value!, {
              shouldDirty: true,
              shouldValidate: true,
            })
          }
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium">
          Échelon
        </label>
        <EchelonSelect
          value={form.watch("recrutement.echelon")}
          onChange={(value) =>
            form.setValue("recrutement.echelon", value!, {
              shouldDirty: true,
              shouldValidate: true,
            })
          }
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium">
          Structure d'affectation
        </label>
        <StructureSelect
          value={form.watch("recrutement.structure")}
          onChange={(value) =>
            form.setValue("recrutement.structure", value!, {
              shouldDirty: true,
              shouldValidate: true,
            })
          }
        />
      </div>

      <div>
        <label
          htmlFor="date_recrutement"
          className="mb-2 block text-sm font-medium"
        >
          Date de recrutement
        </label>

        <Input
          id="date_recrutement"
          type="date"
          {...form.register("recrutement.date_recrutement")}
        />
      </div>
    </div>
  );
}