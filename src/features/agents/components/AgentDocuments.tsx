// src/features/agents/components/AgentDocuments.tsx

"use client";

import {
  AlertTriangle,
  FolderOpen,
  ShieldCheck,
} from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { useAgentDocuments } from "@/features/agents/hooks/useAgentDocuments";
import DocumentDialog from "./DocumentDialog";
import type { DocumentPersonnelAgent } from "@/services/agent.service";
import type { DocumentAdministratifAgent } from "@/services/agent.service";
import DocumentCard from "@/components/documents/DocumentCard";

interface AgentDocumentsProps {
  agentId: number;
}

function formatFileSize(size: number) {
  if (size < 1024) {
    return `${size} o`;
  }

  if (size < 1024 * 1024) {
    return `${(size / 1024).toFixed(1)} Ko`;
  }

  return `${(size / (1024 * 1024)).toFixed(1)} Mo`;
}

export default function AgentDocuments({
  agentId,
}: AgentDocumentsProps) {
  const [dialogOpen, setDialogOpen] = useState(false);

  const {
    data,
    isLoading,
    isError,
    refetch,
  } = useAgentDocuments(agentId);

  if (isLoading) {
    return (
      <Card className="p-6">
        <p className="text-sm text-muted-foreground">
          Chargement des documents...
        </p>
      </Card>
    );
  }

  if (isError) {
    return (
      <Card className="p-6">
        <p className="text-sm text-destructive">
          Impossible de charger les documents de l'agent.
        </p>
      </Card>
    );
  }

  return (
    <>
      <DocumentDialog
        agentId={agentId}
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        onSuccess={refetch}
      />

      {!data || data.synthese.total_documents === 0 ? (
        <Card className="p-10">
          <div className="text-center">
            <FolderOpen className="mx-auto h-8 w-8 text-muted-foreground" />

            <h2 className="mt-4 text-lg font-semibold">
              Aucun document
            </h2>

            <p className="mt-2 text-sm text-muted-foreground">
              Aucun document n'est enregistré dans le dossier de cet agent.
            </p>

            <Button
              className="mt-6"
              onClick={() => setDialogOpen(true)}
            >
              Ajouter un document
            </Button>
          </div>
        </Card>
      ) : (
        <div className="space-y-6">

          {/* Header */}

          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-xl font-semibold">
                Documents
              </h2>

              <p className="mt-1 text-sm text-muted-foreground">
                Pièces du dossier individuel et documents administratifs
              </p>
            </div>

            <Button
              onClick={() => setDialogOpen(true)}
            >
              Ajouter un document
            </Button>
          </div>

      {/* Synthèse */}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Card className="p-5">
          <p className="text-sm text-muted-foreground">
            Total documents
          </p>

          <p className="mt-2 text-3xl font-semibold">
            {data.synthese.total_documents}
          </p>
        </Card>

        <Card className="p-5">
          <p className="text-sm text-muted-foreground">
            Documents personnels
          </p>

          <p className="mt-2 text-3xl font-semibold">
            {data.synthese.documents_personnels}
          </p>
        </Card>

        <Card className="p-5">
          <p className="text-sm text-muted-foreground">
            Documents administratifs
          </p>

          <p className="mt-2 text-3xl font-semibold">
            {data.synthese.documents_administratifs}
          </p>
        </Card>

        <Card className="p-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm text-muted-foreground">
                À vérifier
              </p>

              <p className="mt-2 text-3xl font-semibold">
                {data.synthese.documents_a_verifier}
              </p>
            </div>

            <ShieldCheck className="h-6 w-6 text-muted-foreground" />
          </div>
        </Card>
      </div>

      {/* Alertes expiration */}

      {(data.synthese.documents_expires > 0 ||
        data.synthese.documents_expirant_bientot > 0) && (
        <Card className="p-5">
          <div className="flex items-start gap-3">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" />

            <div>
              <p className="font-medium">
                Documents nécessitant une attention
              </p>

              <p className="mt-1 text-sm text-muted-foreground">
                {data.synthese.documents_expires} document(s) expiré(s)
                {" · "}
                {data.synthese.documents_expirant_bientot} document(s)
                expirant bientôt
              </p>
            </div>
          </div>
        </Card>
      )}

      {/* Documents personnels */}

      <Card className="p-6">
        <div className="mb-6">
          <h3 className="text-lg font-semibold">
            Pièces du dossier personnel
          </h3>

          <p className="mt-1 text-sm text-muted-foreground">
            Documents permanents rattachés directement à l'agent
          </p>
        </div>

        {data.documents_personnels.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            Aucun document personnel enregistré.
          </p>
        ) : (
          <div className="divide-y">
            {data.documents_personnels.map((document: DocumentPersonnelAgent) => (
              <DocumentCard
                key={document.id}
                doc={document}
                showVerification
                showExpiration
                showActions
              />
            ))}
          </div>
        )}
      </Card>

      {/* Documents administratifs */}

      <Card className="p-6">
        <div className="mb-6">
          <h3 className="text-lg font-semibold">
            Documents administratifs
          </h3>

          <p className="mt-1 text-sm text-muted-foreground">
            Actes et pièces justificatives liés aux événements
            de carrière
          </p>
        </div>

        {data.documents_administratifs.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            Aucun document administratif enregistré.
          </p>
        ) : (
          <div className="divide-y">
            {data.documents_administratifs.map((document: DocumentAdministratifAgent) => (
              <DocumentCard
                key={document.id}
                doc={document}
                showStructure
                showEvenement
                showActions
              />
            ))}
          </div>
        )}
      </Card>
    </div>
      )}
    </>
  );
}