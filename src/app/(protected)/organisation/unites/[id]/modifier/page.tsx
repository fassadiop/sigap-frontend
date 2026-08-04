"use client";

import { useParams, useRouter } from "next/navigation";

import UniteForm from "@/features/organisation/components/UniteForm";

import {
  useUnite,
  useUpdateUnite,
} from "@/hooks/useUnite";

import type { UniteFormData } from "@/schemas/organisation/unite.schema";

export default function ModifierUnitePage() {
  const router = useRouter();
  const params = useParams();

  const id = Number(params.id);

  const {
    data: unite,
    isLoading,
    isError,
  } = useUnite(id);

  const {
    mutateAsync,
    isPending,
  } = useUpdateUnite();

  async function handleSubmit(
    values: UniteFormData
  ) {
    await mutateAsync({
      id,
      data: {
        structure: values.structure,
        parent: values.parent,

        type_unite: values.type_unite,

        code: values.code,
        sigle: values.sigle ?? "",
        nom: values.nom,

        ordre: values.ordre,

        responsable: values.responsable,

        actif: values.actif ?? true,
      },
    });

    router.push("/organisation/unites");
  }

  function handleCancel() {
    router.back();
  }

  if (isLoading) {
    return (
      <p className="text-sm text-muted-foreground">
        Chargement de l'unité...
      </p>
    );
  }

  if (isError || !unite) {
    return (
      <p className="text-sm text-destructive">
        Impossible de charger cette unité.
      </p>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">
          Modifier une unité organisationnelle
        </h1>

        <p className="mt-1 text-sm text-muted-foreground">
          Modification des informations de l'unité.
        </p>
      </div>

      <UniteForm
        loading={isPending}
        defaultValues={{
          structure: unite.structure.id,

          parent: unite.parent?.id ?? null,

          type_unite: unite.type_unite.id,

          code: unite.code,
          sigle: unite.sigle,
          nom: unite.nom,

          ordre: unite.ordre,

          // ⚠️ Voir remarque ci-dessous
          responsable: null,

          actif: unite.actif,
        }}
        onSubmit={handleSubmit}
        onCancel={handleCancel}
      />
    </div>
  );
}