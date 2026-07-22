"use client";

import { UseFormReturn } from "react-hook-form";

import {
  StructureSelect,
  UniteSelect,
  PosteSelect,
} from "@/components/selects";

import type { EvenementFormData } from "@/schemas/evenement.schema";

interface MutationFieldsProps {
  form: UseFormReturn<EvenementFormData>;
}

export default function MutationFields({
  form,
}: MutationFieldsProps) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      <div>
        <label className="mb-2 block text-sm font-medium">
          Structure
        </label>
        <StructureSelect
          value={form.watch("mutation.structure")}
          onChange={(value) =>
            form.setValue("mutation.structure", value ?? 0)
          }
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium">
          Unité
        </label>
        <UniteSelect
          value={form.watch("mutation.unite")}
          onChange={(value) =>
            form.setValue("mutation.unite", value ?? 0)
          }
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium">
          Poste
        </label>
        <PosteSelect
          value={form.watch("mutation.poste")}
          onChange={(value) =>
            form.setValue("mutation.poste", value ?? 0)
          }
        />
      </div>
    </div>
  );
}