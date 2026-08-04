"use client";

import { useRouter } from "next/navigation";

import PosteForm from "@/features/organisation/components/PosteForm";

import { useCreatePoste } from "@/hooks/usePoste";

import type { PosteFormData } from "@/schemas/organisation/poste.schema";

export default function NouveauPostePage() {
  const router = useRouter();

  const { mutateAsync, isPending } = useCreatePoste();

  async function handleSubmit(
    values: PosteFormData
  ) {
    await mutateAsync({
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
    });

    router.push("/organisation/postes");
  }

  function handleCancel() {
    router.back();
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">
          Nouveau poste
        </h1>

        <p className="mt-1 text-sm text-muted-foreground">
          Création d'un poste dans l'organisation.
        </p>
      </div>

      <PosteForm
        loading={isPending}
        onSubmit={handleSubmit}
        onCancel={handleCancel}
      />
    </div>
  );
}