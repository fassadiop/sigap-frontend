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
  const structureId = form.watch(
    "nomination.structure"
  );

  const uniteId = form.watch(
    "nomination.unite"
  );

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      <div>
        <label className="mb-2 block text-sm font-medium">
          Structure
        </label>

        <StructureSelect
          value={structureId}
          onChange={(value) => {
            form.setValue(
              "nomination.structure",
              value ?? 0
            );

            form.setValue(
              "nomination.unite",
              0
            );

            form.setValue(
              "nomination.poste",
              0
            );
          }}
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium">
          Unité organisationnelle
        </label>

        <UniteSelect
          structureId={structureId}
          value={uniteId}
          onChange={(value) => {
            form.setValue(
              "nomination.unite",
              value ?? 0
            );

            form.setValue(
              "nomination.poste",
              0
            );
          }}
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium">
          Poste
        </label>

        <PosteSelect
          uniteId={uniteId}
          value={form.watch("nomination.poste")}
          onChange={(value) =>
            form.setValue(
              "nomination.poste",
              value ?? 0
            )
          }
        />
      </div>
    </div>
  );
}