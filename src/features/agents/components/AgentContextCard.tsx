import {
  Briefcase,
  Building2,
  IdCard,
  MapPin,
  Shield,
  User,
} from "lucide-react";

import { AgentCV } from "@/services/agent.service";

interface AgentContextCardProps {
  cv: AgentCV | null;
  loading?: boolean;
}

interface InfoRowProps {
  label: string;
  value?: string | null;
}

function InfoRow({ label, value }: InfoRowProps) {
  return (
    <div className="space-y-1">
      <p className="text-xs uppercase tracking-wide text-muted-foreground">
        {label}
      </p>

      <p className="text-sm font-medium break-words">
        {value || "-"}
      </p>
    </div>
  );
}

export default function AgentContextCard({
  cv,
  loading = false,
}: AgentContextCardProps) {
  if (loading) {
    return (
      <div className="rounded-lg border bg-card p-6">
        <p className="text-sm text-muted-foreground">
          Chargement des informations de l'agent...
        </p>
      </div>
    );
  }

  if (!cv) {
    return null;
  }

  const {
    agent,
    situation_administrative,
    affectation,
    occupation,
  } = cv;

  return (
    <div className="rounded-lg border bg-card shadow-sm">
      <div className="border-b px-6 py-4">
        <h3 className="text-lg font-semibold">
          Agent sélectionné
        </h3>

        <p className="text-sm text-muted-foreground">
          Vérifiez les informations avant de créer
          l'événement.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 p-6 sm:grid-cols-2 lg:grid-cols-4">

        {/* Identité */}

        <section className="rounded-lg border bg-muted/20 p-4 space-y-4">
          <div className="flex items-center gap-2">
            <User className="h-4 w-4" />
            <h4 className="font-semibold">
              Identité
            </h4>
          </div>

          <InfoRow
            label="Matricule"
            value={
              agent.matricule ||
              agent.numero_solde
            }
          />

          <InfoRow
            label="Nom"
            value={`${agent.nom} ${agent.prenom}`}
          />
        </section>

        {/* Situation administrative */}

        <section className="rounded-lg border bg-muted/20 p-4 space-y-4">
          <div className="flex items-center gap-2">
            <Shield className="h-4 w-4" />
            <h4 className="font-semibold">
              Situation administrative
            </h4>
          </div>

          <InfoRow
            label="Corps"
            value={
              situation_administrative?.corps
                ?.libelle
            }
          />

          <InfoRow
            label="Grade"
            value={
              situation_administrative?.grade
                ?.libelle
            }
          />

          <InfoRow
            label="Classe"
            value={
              situation_administrative?.classe
                ?.libelle
            }
          />

          <InfoRow
            label="Échelon"
            value={
              situation_administrative?.echelon
                ?.libelle
            }
          />

          <InfoRow
            label="Position"
            value={
              situation_administrative
                ?.position_administrative
                ?.libelle
            }
          />
        </section>

        {/* Affectation */}

        <section className="rounded-lg border bg-muted/20 p-4 space-y-4">
          <div className="flex items-center gap-2">
            <Building2 className="h-4 w-4" />
            <h4 className="font-semibold">
              Affectation
            </h4>
          </div>

          <InfoRow
            label="Structure"
            value={
              affectation?.structure?.nom
            }
          />

          <InfoRow
            label="Unité"
            value={
              affectation?.unite?.nom
            }
          />

          <InfoRow
            label="Poste"
            value={
              affectation?.poste?.libelle
            }
          />
        </section>

        {/* Occupation */}

        <section className="rounded-lg border bg-muted/20 p-4 space-y-4">
          <div className="flex items-center gap-2">
            <Briefcase className="h-4 w-4" />
            <h4 className="font-semibold">
              Occupation du poste
            </h4>
          </div>

          <InfoRow
            label="Poste occupé"
            value={
              occupation?.poste?.libelle
            }
          />

          <InfoRow
            label="Intérim"
            value={
              occupation?.est_interim
                ? "Oui"
                : "Non"
            }
          />
        </section>
      </div>
    </div>
  );
}