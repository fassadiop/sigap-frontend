"use client";

import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowLeft, UserRound } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

import { Card } from "@/components/ui/Card";
import { useAgentCV } from "@/features/agents/hooks/useAgentCV";
import CareerTimeline from "@/features/agents/components/CareerTimeline";
import AgentDossierNav, {
  AgentDossierSection,
} from "@/features/agents/components/AgentDossierNav";
import AgentOverview from "@/features/agents/components/AgentOverview";
import AgentConges from "@/features/agents/components/AgentConges";
import AgentAbsences from "@/features/agents/components/AgentAbsences";
import AgentDocuments from "@/features/agents/components/AgentDocuments";
import AgentDossierMedical from "@/features/agents/components/AgentDossierMedical";

export default function AgentDetailPage() {
  const [activeSection, setActiveSection] =
  useState<AgentDossierSection>("general");

  const router = useRouter();

  const params = useParams();
  const agentId = Number(params.id);

  const { data, isLoading, isError } = useAgentCV(agentId);

  // ===== DEBUG =====
  if (data) {
    console.log("Photo API :", data.agent.photo);
  }

  return (
      <div className="space-y-6">
        <Link
          href="/agents"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Retour aux agents
        </Link>

        {isLoading && (
          <p className="text-sm text-muted-foreground">
            Chargement du dossier de l'agent...
          </p>
        )}

        {isError && (
          <p className="text-sm text-destructive">
            Impossible de charger le dossier de l'agent.
          </p>
        )}

        {data && (
          <>
            {/* Identité */}
            <Card className="p-6">
              <div className="flex items-start gap-5">
                <div className="shrink-0">
                    {data.agent.photo ? (
                        <img
                        src={data.agent.photo}
                        alt={`${data.agent.prenom} ${data.agent.nom}`}
                        className="h-24 w-24 rounded-full border object-cover"
                        />
                    ) : (
                        <div className="h-24 w-24 rounded-full border-2 border-slate-200 object-cover shadow-sm">
                        <UserRound className="h-10 w-10" />
                        </div>
                    )}
                </div>

                <Button
                    onClick={() =>
                        router.push(
                            `/agents/${agentId}/modifier`
                        )
                    }
                >
                    Modifier
                </Button>

                <div>
                  <h1 className="text-2xl font-bold">
                    {data.agent.prenom} {data.agent.nom}
                  </h1>

                  <p className="mt-1 text-sm text-muted-foreground">
                    {data.agent.numero_solde ||
                      data.agent.matricule ||
                      "Sans matricule"}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-x-8 gap-y-2 text-sm">
                    <p>
                      <span className="text-muted-foreground">
                        Né(e) le :
                      </span>{" "}
                      {data.agent.date_naissance}
                    </p>

                    <p>
                      <span className="text-muted-foreground">
                        Lieu :
                      </span>{" "}
                      {data.agent.lieu_naissance}
                    </p>

                    <p>
                      <span className="text-muted-foreground">
                        Recrutement :
                      </span>{" "}
                      {data.agent.date_recrutement}
                    </p>
                  </div>
                </div>
              </div>
            </Card>

            <AgentDossierNav
                activeSection={activeSection}
                onSectionChange={setActiveSection}
            />
            {activeSection === "general" && (
                <AgentOverview data={data} />
            )}

            {activeSection === "carriere" && (
                <div className="space-y-6">            

                {/* Situation administrative */}
                <Card className="p-6">
                <div className="mb-6">
                    <h2 className="text-lg font-semibold">
                    Situation administrative
                    </h2>

                    <p className="text-sm text-muted-foreground">
                    Situation actuelle de l'agent
                    </p>
                </div>

                {data.situation_administrative ? (
                    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                    <div>
                        <p className="text-xs text-muted-foreground">
                        Position administrative
                        </p>

                        <p className="mt-1 font-medium">
                        {data.situation_administrative
                            .position_administrative?.libelle || "—"}
                        </p>
                    </div>

                    <div>
                        <p className="text-xs text-muted-foreground">
                        Corps
                        </p>

                        <p className="mt-1 font-medium">
                        {data.situation_administrative.corps?.libelle || "—"}
                        </p>
                    </div>

                    <div>
                        <p className="text-xs text-muted-foreground">
                        Grade
                        </p>

                        <p className="mt-1 font-medium">
                        {data.situation_administrative.grade?.libelle || "—"}
                        </p>
                    </div>

                    <div>
                        <p className="text-xs text-muted-foreground">
                        Classe
                        </p>

                        <p className="mt-1 font-medium">
                        {data.situation_administrative.classe?.libelle || "—"}
                        </p>
                    </div>

                    <div>
                        <p className="text-xs text-muted-foreground">
                        Échelon
                        </p>

                        <p className="mt-1 font-medium">
                        {data.situation_administrative.echelon?.libelle || "—"}
                        </p>
                    </div>

                    <div>
                        <p className="text-xs text-muted-foreground">
                        Date d'effet
                        </p>

                        <p className="mt-1 font-medium">
                        {data.situation_administrative.date_effet}
                        </p>
                    </div>
                    </div>
                ) : (
                    <p className="text-sm text-muted-foreground">
                    Aucune situation administrative courante.
                    </p>
                )}
                </Card>

                {/* Affectation et occupation */}
                <div className="grid gap-6 xl:grid-cols-2">
                <Card className="p-6">
                    <div className="mb-6">
                    <h2 className="text-lg font-semibold">
                        Affectation actuelle
                    </h2>

                    <p className="text-sm text-muted-foreground">
                        Rattachement organisationnel de l'agent
                    </p>
                    </div>

                    {data.affectation ? (
                    <div className="space-y-5">
                        <div>
                        <p className="text-xs text-muted-foreground">
                            Structure
                        </p>

                        <p className="mt-1 font-medium">
                            {data.affectation.structure?.nom || "—"}
                        </p>
                        </div>

                        <div>
                        <p className="text-xs text-muted-foreground">
                            Unité
                        </p>

                        <p className="mt-1 font-medium">
                            {data.affectation.unite?.nom || "—"}
                        </p>
                        </div>

                        <div>
                        <p className="text-xs text-muted-foreground">
                            Poste
                        </p>

                        <p className="mt-1 font-medium">
                            {data.affectation.poste?.libelle || "—"}
                        </p>
                        </div>

                        <div>
                        <p className="text-xs text-muted-foreground">
                            Prise de service
                        </p>

                        <p className="mt-1 font-medium">
                            {data.affectation.date_prise_service || "—"}
                        </p>
                        </div>
                    </div>
                    ) : (
                    <p className="text-sm text-muted-foreground">
                        Aucune affectation courante.
                    </p>
                    )}
                </Card>

                <Card className="p-6">
                    <div className="mb-6">
                    <h2 className="text-lg font-semibold">
                        Occupation actuelle
                    </h2>

                    <p className="text-sm text-muted-foreground">
                        Poste actuellement occupé par l'agent
                    </p>
                    </div>

                    {data.occupation ? (
                    <div className="space-y-5">
                        <div>
                        <p className="text-xs text-muted-foreground">
                            Poste
                        </p>

                        <p className="mt-1 font-medium">
                            {data.occupation.poste.libelle}
                        </p>
                        </div>

                        <div>
                        <p className="text-xs text-muted-foreground">
                            Depuis le
                        </p>

                        <p className="mt-1 font-medium">
                            {data.occupation.date_debut}
                        </p>
                        </div>

                        <div>
                        <p className="text-xs text-muted-foreground">
                            Nature
                        </p>

                        <p className="mt-1 font-medium">
                            {data.occupation.est_interim
                            ? "Intérim"
                            : "Occupation titulaire"}
                        </p>
                        </div>
                    </div>
                    ) : (
                    <p className="text-sm text-muted-foreground">
                        Aucun poste actuellement occupé.
                    </p>
                    )}
                </Card>
                </div>

                <CareerTimeline evenements={data.evenements} />
          </div>
            )}

            {activeSection === "documents" && (
                <AgentDocuments agentId={agentId} />
            )}

            {activeSection === "medical" && (
                <AgentDossierMedical agentId={agentId} />
            )}

            {activeSection === "conges" && (
                <AgentConges agentId={agentId} />
            )}

            {activeSection === "absences" && (
                <AgentAbsences agentId={agentId} />
            )}

            {/* Placeholder pour les sections restantes */}
            {activeSection !== "general" &&
                activeSection !== "carriere" &&
                activeSection !== "documents" &&
                activeSection !== "medical" &&
                activeSection !== "conges" &&
                activeSection !== "absences" && (
                    <Card className="p-10">
                    <div className="text-center">
                        <h2 className="text-lg font-semibold">
                        Section en cours de construction
                        </h2>

                        <p className="mt-2 text-sm text-muted-foreground">
                        Cette section du dossier agent sera prochainement
                        connectée au moteur de consultation.
                        </p>
                    </div>
                    </Card>
            )}
            
            </>
            )}
      </div>
  );
}