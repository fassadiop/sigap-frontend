"use client";

import { useEffect, useState } from "react";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import EvenementForm from "@/components/forms/EvenementForm";
import InformationsGeneralesFields from "@/components/forms/InformationsGeneralesFields";
import ActeAdministratifFields from "@/components/forms/ActeAdministratifFields";

import TypeEvenementSelect from "@/components/selects/TypeEvenementSelect";

import TypeEvenementRenderer from "@/features/evenements/components/TypeEvenementRenderer";
import EvenementSuccessDialog from "@/features/evenements/components/EvenementSuccessDialog";

import { useCreateEvenement } from "@/features/evenements/hooks/useCreateEvenement";
import { useTypeEvenements } from "@/features/referentiels/hooks/useTypeEvenements";

import { Agent } from "@/services/agent.service";
import { useAgentCV } from "@/features/agents/hooks/useAgentCV";
import AgentContextCard from "@/features/agents/components/AgentContextCard";

import {
  evenementSchema,
  type EvenementFormData,
} from "@/schemas/evenement.schema";

export default function NouveauEvenementPage() {
  const [typeEvenementId, setTypeEvenementId] =
    useState<number | null>(null);

  /**
   * Agent actuellement sélectionné.
   */
  const [selectedAgent, setSelectedAgent] =
    useState<Agent | null>(null);

  const {
    data: agentCV,
    isLoading: isLoadingCV,
  } = useAgentCV(selectedAgent?.id ?? 0);

  const [successOpen, setSuccessOpen] =
    useState(false);

  const [createdEvenementId, setCreatedEvenementId] =
    useState<number | null>(null);

  const form = useForm<EvenementFormData>({
    resolver: zodResolver(evenementSchema),
    shouldUnregister: true,
    defaultValues: {
      agent: 0,
      type_evenement: 0,
      position_administrative: null,
      date_effet: "",
      date_fin: null,
      reference_acte: "",
      objet: "",
      description: "",
      observation: "",
    },
  });

  const { data: typesEvenements = [] } =
    useTypeEvenements();

  const createEvenement =
    useCreateEvenement();

  /**
   * Synchronise le TypeEvenementSelect
   * avec le formulaire.
   */
  useEffect(() => {
    if (typeEvenementId === null) return;

    form.setValue(
      "type_evenement",
      typeEvenementId,
      {
        shouldDirty: true,
        shouldValidate: true,
      }
    );
  }, [typeEvenementId, form]);

  const typeEvenement =
    typesEvenements.find(
      (item) => item.id === typeEvenementId
    );

  async function onSubmit(
    data: EvenementFormData
  ) {
    console.log("Valeurs du formulaire :", form.getValues());
    const evenement =
      await createEvenement.mutateAsync(data);

    setCreatedEvenementId(evenement.id);
    setSuccessOpen(true);
  }

  return (
    <>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold">
            Nouvel événement de carrière
          </h1>

          <p className="text-sm text-muted-foreground">
            Créez un nouvel événement de carrière
            pour un agent.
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
            <>
              <InformationsGeneralesFields
                control={form.control}
                selectedAgent={selectedAgent}
                onSelectedAgentChange={
                  setSelectedAgent
                }
              />

              <AgentContextCard
                cv={agentCV ?? null}
                loading={isLoadingCV}
              />
            </>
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