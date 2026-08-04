"use client";

import { useParams, useRouter } from "next/navigation";

import AgentForm from "@/features/agents/components/AgentForm";

import { useAgent } from "@/features/agents/hooks/useAgent";
import { useUpdateAgent } from "@/features/agents/hooks/useUpdateAgent";

export default function ModifierAgentPage() {
  const params = useParams();
  const router = useRouter();

  const agentId = Number(params.id);

  const {
    data: agent,
    isLoading,
    isError,
  } = useAgent(agentId);

  const updateAgent = useUpdateAgent();

  if (isLoading) {
    return (
        <p>Chargement...</p>
    );
  }

  if (isError || !agent) {
    return (
        <p>Agent introuvable.</p>
    );
  }

  return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold">
            Modifier un agent
          </h1>

          <p className="text-muted-foreground">
            {agent.prenom} {agent.nom}
          </p>
        </div>

        <AgentForm
          defaultValues={{
            ...agent,
            photo: null,
          }}
          submitLabel="Enregistrer les modifications"
          isSubmitting={updateAgent.isPending}
          onSubmit={async (values) => {
            const updated = await updateAgent.mutateAsync({
              agentId,
              payload: values,
            });

            router.push(`/agents/${updated.id}`);
          }}
        />
      </div>
  );
}