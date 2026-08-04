"use client";

import { UseFormReturn } from "react-hook-form";

import type { EvenementFormData } from "@/schemas/evenement.schema";

import { useState } from "react";

import {
    StructureSelect,
    UniteSelect,
    PosteSelect,
} from "@/components/selects";

interface InterimFieldsProps {
  form: UseFormReturn<EvenementFormData>;
}

export default function InterimFields({
  form,
}: InterimFieldsProps) {
  
  const [structureId, setStructureId] = useState<number | null>(null);
  const [uniteId, setUniteId] = useState<number | null>(null);

  return (
    <div className="grid grid-cols-1 gap-6">
      <div>
        <label className="mb-2 block text-sm font-medium">
          Poste
        </label>

        <div>
          <label className="mb-2 block text-sm font-medium">
              Structure
          </label>

          <StructureSelect
              value={structureId}
              onChange={(value) => {
                  setStructureId(value);

                  // on vide les dépendances
                  setUniteId(null);
                  form.setValue("interim.poste", 0);
              }}
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">
              Unité
          </label>

          <UniteSelect
              structureId={structureId}
              value={uniteId}
              onChange={(value) => {
                  setUniteId(value);

                  form.setValue("interim.poste", 0);
              }}
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">
              Poste
          </label>

          <PosteSelect
              uniteId={uniteId}
              value={form.watch("interim.poste")}
              onChange={(value) =>
                  form.setValue("interim.poste", value ?? 0)
              }
          />
        </div>
      </div>
    </div>
  );
}