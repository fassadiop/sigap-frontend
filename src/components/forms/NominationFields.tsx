"use client";

import { UseFormReturn } from "react-hook-form";

import {
  StructureSelect,
  UniteSelect,
  PosteSelect,
} from "@/components/selects";

import type { EvenementFormData } from "@/schemas/evenement.schema";

interface NominationFieldsProps {
  form: UseFormReturn<EvenementFormData>;
}

export default function NominationFields({
  form,
}: NominationFieldsProps) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      <div>
        <label className="mb-2 block text-sm font-medium">
          Structure
        </label>
        <StructureSelect
          value={form.watch("nomination.structure")}
          onChange={(value) =>
            form.setValue("nomination.structure", value ?? 0)
          }
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium">
          Unité organisationnelle
        </label>
        <UniteSelect
          value={form.watch("nomination.unite_organisationnelle")}
          onChange={(value) =>
            form.setValue(
              "nomination.unite_organisationnelle",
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
          value={form.watch("nomination.poste")}
          onChange={(value) =>
            form.setValue("nomination.poste", value ?? 0)
          }
        />
      </div>
    </div>
  );
}