"use client";

import { Card } from "@/components/ui/Card";
import {
  Loader2,
  AlertCircle,
  FileText,
  HeartPulse,
  FileBadge2,
  ShieldPlus,
  TriangleAlert,
} from "lucide-react";
import { useAgentDossierMedical } from "../hooks/useAgentDossierMedical";
import EtatMedical from "@/components/agents/dossier/medical/EtatMedical";
import HistoriqueMedical from "@/components/agents/HistoriqueMedical";

interface Props {
  agentId: number;
}

export default function AgentDossierMedical({ agentId }: Props) {
  const { data, isLoading, isError } = useAgentDossierMedical(agentId);

  if (isLoading) {
    return (
      <Card className="p-8">
        <div className="flex items-center justify-center gap-3 text-muted-foreground">
          <Loader2 className="h-5 w-5 animate-spin" />
          <span>Chargement du dossier médical...</span>
        </div>
      </Card>
    );
  }

  if (isError) {
    return (
      <Card className="p-8">
        <div className="flex items-center justify-center gap-3 text-destructive">
          <AlertCircle className="h-5 w-5" />
          <span>Impossible de charger le dossier médical.</span>
        </div>
      </Card>
    );
  }

  if (!data) {
    return (
      <Card className="p-8">
        <div className="text-center text-muted-foreground">
          Aucun dossier médical disponible.
        </div>
      </Card>
    );
  }

  return (
    <div className="space-y-6">

      <EtatMedical
        etat={data.resume.etat_medical}
      />

      {/* Résumé */}
      <Card className="p-6">
        <h2 className="mb-4 text-lg font-semibold">
          Résumé médical
        </h2>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">

          <Card className="border">
            <div className="flex items-center justify-between p-5">
              <div>
                <p className="text-sm text-muted-foreground">
                  Événements médicaux
                </p>

                <p className="mt-2 text-3xl font-bold">
                  {data.resume.nombre_evenements}
                </p>
              </div>

              <HeartPulse className="h-8 w-8 text-primary" />
            </div>
          </Card>

          <Card className="border">
            <div className="flex items-center justify-between p-5">
              <div>
                <p className="text-sm text-muted-foreground">
                  Documents médicaux
                </p>

                <p className="mt-2 text-3xl font-bold">
                  {data.resume.nombre_documents}
                </p>
              </div>

              <FileBadge2 className="h-8 w-8 text-primary" />
            </div>
          </Card>

          <Card className="border">
            <div className="flex items-center justify-between p-5">
              <div>
                <p className="text-sm text-muted-foreground">
                  Dernier congé maladie
                </p>

                <p className="mt-2 font-semibold">
                  {data.resume.dernier_conge_maladie?.date_effet ?? "—"}
                </p>
              </div>

              <ShieldPlus className="h-8 w-8 text-primary" />
            </div>
          </Card>

          <Card className="border">
            <div className="flex items-center justify-between p-5">
              <div>
                <p className="text-sm text-muted-foreground">
                  Dernier accident
                </p>

                <p className="mt-2 font-semibold">
                  {data.resume.dernier_accident?.date_effet ?? "—"}
                </p>
              </div>

              <TriangleAlert className="h-8 w-8 text-primary" />
            </div>
          </Card>

        </div>
      </Card>

      {/* Historique */}
      <Card className="p-6">
        <h2 className="mb-6 text-lg font-semibold">
          Historique médical
        </h2>

        <HistoriqueMedical
          historique={data.historique}
        />
      </Card>
    </div>
  );
}