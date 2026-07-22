"use client";

import { UseFormReturn } from "react-hook-form";

import {
  CorpsSelect,
  GradeSelect,
  ClasseSelect,
  EchelonSelect,
  StructureSelect,
  UniteSelect,
  PosteSelect,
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
            form.setValue("recrutement.corps", value ?? 0)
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
            form.setValue("recrutement.grade", value ?? 0)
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
            form.setValue("recrutement.classe", value ?? 0)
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
            form.setValue("recrutement.echelon", value ?? 0)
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
            form.setValue("recrutement.structure", value ?? 0)
          }
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium">
          Unité organisationnelle
        </label>
        <UniteSelect
          value={form.watch("recrutement.unite_organisationnelle")}
          onChange={(value) =>
            form.setValue(
              "recrutement.unite_organisationnelle",
              value ?? 0
            )
          }
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium">
          Poste
        </label>
        <PosteSelect
          value={form.watch("recrutement.poste")}
          onChange={(value) =>
            form.setValue("recrutement.poste", value ?? 0)
          }
        />
      </div>

      <div>
        <label
          htmlFor="type_recrutement"
          className="mb-2 block text-sm font-medium"
        >
          Type de recrutement
        </label>

        <Input
          id="type_recrutement"
          {...form.register("recrutement.type_recrutement")}
        />
      </div>
    </div>
  );
}