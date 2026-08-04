"use client";

import { useRouter } from "next/navigation";

import UniteForm from "@/features/organisation/components/UniteForm";

import { useCreateUnite } from "@/hooks/useUnite";

import type { UniteFormData } from "@/schemas/organisation/unite.schema";

export default function NouvelleUnitePage() {
  const router = useRouter();

  const { mutateAsync, isPending } = useCreateUnite();

  async function handleSubmit(
    values: UniteFormData
  ) {
    await mutateAsync({
      structure: values.structure,
      parent: values.parent,

      type_unite: values.type_unite,

      code: values.code,
      sigle: values.sigle ?? "",
      nom: values.nom,

      ordre: values.ordre,

      responsable: values.responsable,

      actif: values.actif ?? true,
    });

    router.push("/organisation/unites");
  }

  function handleCancel() {
    router.back();
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">
          Nouvelle unité organisationnelle
        </h1>

        <p className="mt-1 text-sm text-muted-foreground">
          Création d'une nouvelle unité organisationnelle.
        </p>
      </div>

      <UniteForm
        loading={isPending}
        onSubmit={handleSubmit}
        onCancel={handleCancel}
      />
    </div>
  );
}