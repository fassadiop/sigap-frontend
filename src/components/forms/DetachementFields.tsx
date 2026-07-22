"use client";

import { UseFormReturn } from "react-hook-form";

import { Input } from "@/components/ui";

import type { EvenementFormData } from "@/schemas/evenement.schema";

interface DetachementFieldsProps {
  form: UseFormReturn<EvenementFormData>;
}

export default function DetachementFields({
  form,
}: DetachementFieldsProps) {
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
          {...form.register("detachement.organisme_accueil")}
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
          {...form.register("detachement.structure")}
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
          {...form.register("detachement.unite")}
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
          {...form.register("detachement.date_debut")}
        />
      </div>

      <div>
        <label
          htmlFor="date_fin"
          className="mb-2 block text-sm font-medium"
        >
          Date de fin
        </label>
        <Input
          id="date_fin"
          type="date"
          {...form.register("detachement.date_fin")}
        />
      </div>
    </div>
  );
}