"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

import AgentForm from "@/features/agents/components/AgentForm";
import { useCreateAgent } from "@/features/agents/hooks/useCreateAgent";

import type { AgentFormValues } from "@/features/agents/schemas/agent.schema";

export default function NouvelAgentPage() {
  const router = useRouter();

  const createAgent = useCreateAgent();

  const handleSubmit = async (
    values: AgentFormValues
  ) => {
    try {
      const agent =
        await createAgent.mutateAsync(values);

      router.push(
        `/agents/${agent.id}`
      );
    } catch (error) {
      console.error(
        "Erreur lors de la création de l'agent :",
        error
      );
    }
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6">

      {/* En-tête */}

      <div className="flex items-center gap-4">

        <Button
          type="button"
          variant="outline"
          size="icon"
          onClick={() => router.back()}
        >
          <ArrowLeft className="h-4 w-4" />
        </Button>

        <div>
          <h1 className="text-2xl font-semibold">
            Nouvel agent
          </h1>

          <p className="text-sm text-muted-foreground">
            Enregistrer un nouvel agent dans le SGCP
          </p>
        </div>

      </div>

      {/* Erreur API */}

      {createAgent.isError && (
        <div className="rounded-lg border border-destructive/50 bg-destructive/10 p-4">
          <p className="text-sm text-destructive">
            Une erreur est survenue lors de
            l'enregistrement de l'agent.
          </p>
        </div>
      )}

      {/* Formulaire */}

      <Card className="p-6">
        <AgentForm
          onSubmit={handleSubmit}
          isSubmitting={
            createAgent.isPending
          }
        />
      </Card>

    </div>
  );
}