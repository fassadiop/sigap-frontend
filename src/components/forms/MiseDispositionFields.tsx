"use client";

import { UseFormReturn } from "react-hook-form";

import { Input } from "@/components/ui";

import type { EvenementFormData } from "@/schemas/evenement.schema";

interface MiseDispositionFieldsProps {
  form: UseFormReturn<EvenementFormData>;
}

export default function MiseDispositionFields({
  form,
}: MiseDispositionFieldsProps) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      <div>
        <label
          htmlFor="organisme_accueil"
          className="mb-2 block text-sm font-medium"
        >
          Organisme d'accueil
        </label>
        <Input
          id="organisme_accueil"
          {...form.register("mise_disposition.organisme_accueil")}
        />
      </div>

      <div>
        <label
          htmlFor="structure"
          className="mb-2 block text-sm font-medium"
        >
          Structure
        </label>
        <Input
          id="structure"
          {...form.register("mise_disposition.structure")}
        />
      </div>

      <div>
        <label
          htmlFor="unite"
          className="mb-2 block text-sm font-medium"
        >
          Unité
        </label>
        <Input
          id="unite"
          {...form.register("mise_disposition.unite")}
        />
      </div>

      <div>
        <label
          htmlFor="date_debut"
          className="mb-2 block text-sm font-medium"
        >
          Date de début
        </label>
        <Input
          id="date_debut"
          type="date"
          {...form.register("mise_disposition.date_debut")}
        />
      </div>

      <div>
        <label
          htmlFor="date_fin_prevue"
          className="mb-2 block text-sm font-medium"
        >
          Date de fin prévue
        </label>
        <Input
          id="date_fin_prevue"
          type="date"
          {...form.register("mise_disposition.date_fin_prevue")}
        />
      </div>
    </div>
  );
}