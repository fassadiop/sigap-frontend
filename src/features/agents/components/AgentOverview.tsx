import {
  AgentCV,
} from "@/services/agent.service";

import { Card } from "@/components/ui/Card";
import {
  Briefcase,
  Building2,
  Mail,
  MapPin,
  Phone,
  UserRound,
} from "lucide-react";

interface AgentOverviewProps {
  data: AgentCV;
}

export default function AgentOverview({
  data,
}: AgentOverviewProps) {
  const {
    agent,
    situation_administrative,
    affectation,
    occupation,
  } = data;

  return (
    <div className="grid gap-6 xl:grid-cols-2">
      {/* Informations personnelles */}
      <Card className="p-6">
        <div className="mb-6 flex items-center gap-3">
          <UserRound className="h-5 w-5" />

          <div>
            <h2 className="text-lg font-semibold">
              Informations générales
            </h2>

            <p className="text-sm text-muted-foreground">
              Informations personnelles et coordonnées
            </p>
          </div>
        </div>

        <div className="space-y-5">
          <div>
            <p className="text-xs text-muted-foreground">
              Nom complet
            </p>

            <p className="mt-1 font-medium">
              {agent.prenom} {agent.nom}
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <p className="text-xs text-muted-foreground">
                Matricule
              </p>

              <p className="mt-1 font-medium">
                {agent.matricule || "—"}
              </p>
            </div>

            <div>
              <p className="text-xs text-muted-foreground">
                Numéro de contrat
              </p>

              <p className="mt-1 font-medium">
                {agent.numero_solde || "—"}
              </p>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <p className="text-xs text-muted-foreground">
                Date de naissance
              </p>

              <p className="mt-1 font-medium">
                {agent.date_naissance}
              </p>
            </div>

            <div>
              <p className="text-xs text-muted-foreground">
                Lieu de naissance
              </p>

              <p className="mt-1 font-medium">
                {agent.lieu_naissance}
              </p>
            </div>
          </div>

          <div className="space-y-3 border-t pt-5">
            <div className="flex items-center gap-3 text-sm">
              <Phone className="h-4 w-4 text-muted-foreground" />

              <span>
                {agent.telephone || "Téléphone non renseigné"}
              </span>
            </div>

            <div className="flex items-center gap-3 text-sm">
              <Mail className="h-4 w-4 text-muted-foreground" />

              <span>
                {agent.email || "Email non renseigné"}
              </span>
            </div>

            <div className="flex items-center gap-3 text-sm">
              <MapPin className="h-4 w-4 text-muted-foreground" />

              <span>
                {agent.adresse || "Adresse non renseignée"}
              </span>
            </div>
          </div>
        </div>
      </Card>

      {/* Situation professionnelle */}
      <Card className="p-6">
        <div className="mb-6 flex items-center gap-3">
          <Briefcase className="h-5 w-5" />

          <div>
            <h2 className="text-lg font-semibold">
              Situation professionnelle
            </h2>

            <p className="text-sm text-muted-foreground">
              Situation actuelle de l'agent
            </p>
          </div>
        </div>

        <div className="space-y-5">
          <div>
            <p className="text-xs text-muted-foreground">
              Position administrative
            </p>

            <p className="mt-1 font-medium">
              {situation_administrative
                ?.position_administrative?.libelle || "—"}
            </p>
          </div>

          <div>
            <p className="text-xs text-muted-foreground">
              Corps
            </p>

            <p className="mt-1 font-medium">
              {situation_administrative?.corps?.libelle || "—"}
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <p className="text-xs text-muted-foreground">
                Grade
              </p>

              <p className="mt-1 font-medium">
                {situation_administrative?.grade?.libelle || "—"}
              </p>
            </div>

            <div>
              <p className="text-xs text-muted-foreground">
                Échelon
              </p>

              <p className="mt-1 font-medium">
                {situation_administrative?.echelon?.libelle || "—"}
              </p>
            </div>
          </div>

          <div className="border-t pt-5">
            <div className="flex items-start gap-3">
              <Building2 className="mt-0.5 h-4 w-4 text-muted-foreground" />

              <div>
                <p className="text-xs text-muted-foreground">
                  Affectation
                </p>

                <p className="mt-1 font-medium">
                  {affectation?.structure?.nom ||
                    "Aucune affectation courante"}
                </p>

                {affectation?.unite && (
                  <p className="mt-1 text-sm text-muted-foreground">
                    {affectation.unite.nom}
                  </p>
                )}
              </div>
            </div>
          </div>

          <div>
            <p className="text-xs text-muted-foreground">
              Poste occupé
            </p>

            <p className="mt-1 font-medium">
              {occupation?.poste?.libelle ||
                "Aucun poste actuellement occupé"}
            </p>

            {occupation?.est_interim && (
              <p className="mt-1 text-sm text-muted-foreground">
                Occupation par intérim
              </p>
            )}
          </div>

          <div>
            <p className="text-xs text-muted-foreground">
              Date de recrutement
            </p>

            <p className="mt-1 font-medium">
              {agent.date_recrutement}
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}