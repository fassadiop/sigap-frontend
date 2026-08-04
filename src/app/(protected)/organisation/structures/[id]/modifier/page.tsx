"use client";

import { useParams, useRouter } from "next/navigation";

import StructureForm from "@/features/organisation/components/StructureForm";

import {
  useStructure,
  useUpdateStructure,
} from "@/hooks/useStructure";

import type { StructureFormData } from "@/schemas/organisation/structure.schema";

export default function ModifierStructurePage() {
  const router = useRouter();
  const params = useParams();

  const id = Number(params.id);

  const {
    data: structure,
    isLoading,
    isError,
  } = useStructure(id);

  const {
    mutateAsync,
    isPending,
  } = useUpdateStructure();

  async function handleSubmit(
    values: StructureFormData
  ) {
    await mutateAsync({
      id,
      data: {
        type_structure: values.type_structure,
        parent: values.parent,

        code: values.code,
        nom: values.nom,
        sigle: values.sigle,

        telephone: values.telephone ?? "",
        email: values.email ?? "",
        adresse: values.adresse ?? "",
        site_web: values.site_web ?? "",

        date_creation: values.date_creation,
        actif: values.actif ?? true,
      },
    });

    router.push("/organisation/structures");
  }

  function handleCancel() {
    router.back();
  }

  if (isLoading) {
    return (
      <p className="text-sm text-muted-foreground">
        Chargement de la structure...
      </p>
    );
  }

  if (isError || !structure) {
    return (
      <p className="text-sm text-destructive">
        Impossible de charger cette structure.
      </p>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">
          Modifier une structure
        </h1>

        <p className="mt-1 text-sm text-muted-foreground">
          Modification des informations de la structure.
        </p>
      </div>

      <StructureForm
        loading={isPending}
        defaultValues={{
          type_structure:
            structure.type_structure.id,

          parent:
            structure.parent?.id ?? null,

          code: structure.code,
          nom: structure.nom,
          sigle: structure.sigle,

          telephone:
            structure.telephone,

          email: structure.email,

          adresse:
            structure.adresse,

          site_web:
            structure.site_web,

          date_creation:
            structure.date_creation,

          actif: structure.actif,
        }}
        onSubmit={handleSubmit}
        onCancel={handleCancel}
      />
    </div>
  );
}