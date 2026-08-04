"use client";

import { useRouter } from "next/navigation";

import StructureForm from "@/features/organisation/components/StructureForm";

import { useCreateStructure } from "@/hooks/useStructure";

import type { StructureFormData } from "@/schemas/organisation/structure.schema";

export default function NouvelleStructurePage() {
  const router = useRouter();

  const { mutateAsync, isPending } =
    useCreateStructure();

  async function handleSubmit(
    values: StructureFormData
  ) {
    await mutateAsync({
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
    });

    router.push(
      "/organisation/structures"
    );
  }

  function handleCancel() {
    router.back();
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">
          Nouvelle structure
        </h1>

        <p className="mt-1 text-sm text-muted-foreground">
          Création d'une nouvelle structure
          administrative.
        </p>
      </div>

      <StructureForm
        loading={isPending}
        onSubmit={handleSubmit}
        onCancel={handleCancel}
      />
    </div>
  )
}
