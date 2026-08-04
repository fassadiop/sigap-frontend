"use client";

import { useParams, useRouter } from "next/navigation";

import PosteForm from "@/features/organisation/components/PosteForm";

import {
  usePoste,
  useUpdatePoste,
} from "@/hooks/usePoste";

import type { PosteFormData } from "@/schemas/organisation/poste.schema";

export default function ModifierPostePage() {
  const router = useRouter();
  const params = useParams();

  const id = Number(params.id);

  const {
    data: poste,
    isLoading,
    isError,
  } = usePoste(id);

  const {
    mutateAsync,
    isPending,
  } = useUpdatePoste();

  async function handleSubmit(
    values: PosteFormData
  ) {
    await mutateAsync({
      id,
      data: {
        structure: values.structure,
        unite: values.unite,

        code: values.code,
        libelle: values.libelle,
        description: values.description ?? "",

        hierarchie_minimale:
          values.hierarchie_minimale,

        est_responsable:
          values.est_responsable ?? false,

        est_budgetise:
          values.est_budgetise ?? true,

        actif: values.actif ?? true,
      },
    });

    router.push("/organisation/postes");
  }

  function handleCancel() {
    router.back();
  }

  if (isLoading) {
    return (
      <p className="text-sm text-muted-foreground">
        Chargement du poste...
      </p>
    );
  }

  if (isError || !poste) {
    return (
      <p className="text-sm text-destructive">
        Impossible de charger ce poste.
      </p>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">
          Modifier un poste
        </h1>

        <p className="mt-1 text-sm text-muted-foreground">
          Modification des informations du poste.
        </p>
      </div>

      <PosteForm
        loading={isPending}
        defaultValues={{
          structure: poste.structure.id,

          unite: poste.unite?.id ?? null,

          code: poste.code,

          libelle: poste.libelle,

          description: poste.description,

          hierarchie_minimale:
            poste.hierarchie_minimale?.id ?? null,

          est_responsable:
            poste.est_responsable,

          est_budgetise:
            poste.est_budgetise,

          actif: poste.actif,
        }}
        onSubmit={handleSubmit}
        onCancel={handleCancel}
      />
    </div>
  );
}