"use client";

import { useEffect } from "react";
import { UseFormReturn } from "react-hook-form";

import FormField from "@/components/forms/FormField";

import {
  StructureSelect,
  UniteSelect,
  PosteSelect,
} from "@/components/selects";

import type { EvenementFormData } from "@/schemas/evenement.schema";

interface AffectationFieldsProps {
  form: UseFormReturn<EvenementFormData>;
}

export default function AffectationFields({
  form,
}: AffectationFieldsProps) {
  const structureId = form.watch(
    "affectation.structure"
  );

  const uniteId = form.watch(
    "affectation.unite"
  );

  const posteId = form.watch(
    "affectation.poste"
  );

  useEffect(() => {
    form.setValue(
      "affectation.unite",
      undefined
    );

    form.setValue(
      "affectation.poste",
      undefined
    );
  }, [structureId, form]);

  useEffect(() => {
    form.setValue(
      "affectation.poste",
      undefined
    );
  }, [uniteId, form]);

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      <FormField label="Structure">
        <StructureSelect
          value={structureId}
          onChange={(value) =>
            form.setValue(
              "affectation.structure",
              value ?? undefined
            )
          }
        />
      </FormField>

      <FormField label="Unité organisationnelle">
        <UniteSelect
          structureId={
            structureId ?? null
          }
          value={uniteId}
          onChange={(value) =>
            form.setValue(
              "affectation.unite",
              value ?? undefined
            )
          }
        />
      </FormField>

      <FormField label="Poste">
        <PosteSelect
          uniteId={uniteId ?? null}
          value={posteId}
          onChange={(value) =>
            form.setValue(
              "affectation.poste",
              value ?? undefined
            )
          }
        />
      </FormField>
    </div>
  );
}