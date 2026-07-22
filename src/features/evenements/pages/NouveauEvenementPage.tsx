"use client";

import { useState } from "react";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import EvenementForm from "@/components/forms/EvenementForm";
import InformationsGeneralesFields from "@/components/forms/InformationsGeneralesFields";
import ActeAdministratifFields from "@/components/forms/ActeAdministratifFields";

import TypeEvenementSelect from "@/components/selects/TypeEvenementSelect";
import TypeEvenementRenderer from "@/features/evenements/components/TypeEvenementRenderer";
import EvenementSuccessDialog from "@/features/evenements/components/EvenementSuccessDialog";

import { useTypeEvenements } from "@/features/referentiels/hooks/useTypeEvenements";
import { useCreateEvenement } from "@/features/evenements/hooks/useCreateEvenement";

import {
  evenementSchema,
  type EvenementFormData,
} from "@/schemas/evenement.schema";

export default function NouveauEvenementPage() {
  const [typeEvenementId, setTypeEvenementId] = useState<number | null>(null);
  const [successOpen, setSuccessOpen] = useState(false);
  const [createdEvenementId, setCreatedEvenementId] = useState<number | null>(
    null
  );

  const form = useForm<EvenementFormData>({
    resolver: zodResolver(evenementSchema),
    defaultValues: {
      agent: 0,
      type_evenement: 0,
      statut: 0,
      position_administrative: null,
      date_effet: "",
      date_fin: null,
      reference_acte: "",
      objet: "",
      description: "",
      observation: "",
    },
  });

  const { data: typesEvenements = [] } = useTypeEvenements();

  const createEvenement = useCreateEvenement();

  const typeEvenement = typesEvenements.find(
    (item) => item.id === typeEvenementId
  );

  async function onSubmit(data: EvenementFormData) {
    const evenement = await createEvenement.mutateAsync(data);

    setCreatedEvenementId(evenement.id);
    setSuccessOpen(true);
  }
  console.log("type_absence =", form.watch("absence.type_absence"));

  return (
    <>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold">
            Nouvel événement de carrière
          </h1>

          <p className="text-sm text-muted-foreground">
            Créez un nouvel événement de carrière pour un agent.
          </p>
        </div>

        <div className="max-w-md">
          <TypeEvenementSelect
            value={typeEvenementId}
            onChange={setTypeEvenementId}
          />
        </div>

        <EvenementForm
          form={form}
          onSubmit={onSubmit}
          isSubmitting={createEvenement.isPending}
          informationsGenerales={
            <InformationsGeneralesFields
              control={form.control}
            />
          }
          acteAdministratif={
            <ActeAdministratifFields
              control={form.control}
            />
          }
        >
          <TypeEvenementRenderer
            form={form}
            code={typeEvenement?.code}
          />
        </EvenementForm>
      </div>

      {createdEvenementId !== null && (
        <EvenementSuccessDialog
          open={successOpen}
          evenementId={createdEvenementId}
          onOpenChange={setSuccessOpen}
        />
      )}
    </>
  );
}