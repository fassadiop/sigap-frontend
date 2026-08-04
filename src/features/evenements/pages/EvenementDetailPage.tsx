"use client";

import Link from "next/link";
import { useParams } from "next/navigation";

import { Button } from "@/components/ui/Button";

import { useEvenement } from "../hooks/useEvenement";

import EvenementHeader from "../components/EvenementHeader";
import EvenementInformationCard from "../components/EvenementInformationCard";
import ActeAdministratifCard from "../components/ActeAdministratifCard";
import DocumentsEvenementCard from "../components/DocumentsEvenementCard";
import HistoriqueValidationCard from "../components/HistoriqueValidationCard";
import ValiderEvenementDialog from "../components/ValiderEvenementDialog";

import AgentSummaryCard from "../components/AgentSummaryCard";

export default function EvenementDetailPage() {

  const params = useParams();

  const id = Number(params.id);

  const {
    data,
    isLoading,
    isError,
  } = useEvenement(id);

  if (isLoading) {
    return (
      <p className="text-sm text-muted-foreground">
        Chargement de l'événement...
      </p>
    );
  }

  if (isError) {
    return (
      <p className="text-sm text-destructive">
        Impossible de charger l'événement.
      </p>
    );
  }

  if (!data) {
    return (
      <p className="text-sm text-muted-foreground">
        Événement introuvable.
      </p>
    );
  }

  return (
    <div className="space-y-6">

      <EvenementHeader
        typeEvenement={
          data.type_evenement.libelle
        }
        dateEffet={data.date_effet}
        agent={data.agent}
        statut={data.statut}
        actions={
          <>
            <Button
              nativeButton={false}
              variant="outline"
              render={
                <Link
                  href="/evenements"
                />
              }
            >
              Retour
            </Button>

            <Button
              nativeButton={false}
              render={
                <Link
                  href={`/evenements/${data.id}/modifier`}
                />
              }
            >
              Modifier
            </Button>

            {data.statut.code ===
              "EN_ATTENTE" && (
              <ValiderEvenementDialog
                evenementId={data.id}
              />
            )}
          </>
        }
      />

      <div className="grid gap-6 xl:grid-cols-3">

        <div className="xl:col-span-1">

          <AgentSummaryCard
            agent={{
              matricule:
                data.agent.matricule,
              nom: data.agent.nom,
              prenom:
                data.agent.prenom,

              corps: "-",
              grade: "-",
              classe: "-",
              echelon: "-",

              structure: "-",
              poste: "-",

              position:
                data.position_administrative
                  ?.libelle,
            }}
          />

        </div>

        <div className="xl:col-span-2">

          <EvenementInformationCard
            typeEvenement={
              data.type_evenement
                .libelle
            }
            dateEffet={
              data.date_effet
            }
            dateFin={
              data.date_fin
            }
            positionAdministrative={
              data
                .position_administrative
                ?.libelle
            }
            observations={
              data.observation
            }
          />

        </div>

      </div>

      <ActeAdministratifCard
        reference={
          data.reference_acte
        }
        objet={data.objet}
        description={
          data.description
        }
      />

      <DocumentsEvenementCard
        documents={[]}
      />

      <HistoriqueValidationCard
        historique={[]}
      />

    </div>
  );
}