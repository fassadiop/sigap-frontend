"use client";

import {
  BadgeCheck,
  Briefcase,
  Building2,
  Landmark,
  Shield,
  User,
} from "lucide-react";

import { AgentCV } from "@/services/agent.service";

interface AgentContextCardProps {
  cv: AgentCV | null;
  loading?: boolean;
}

interface InfoItemProps {
  label: string;
  value?: string |null;
}

function InfoItem({
  label,
  value,
}: InfoItemProps) {
  return (
    <div className="flex items-center justify-between gap-4 py-1">
      <span className="text-sm text-muted-foreground">
        {label}
      </span>

      <span className="text-sm font-medium text-right">
        {value || "-"}
      </span>
    </div>
  );
}

export default function AgentContextCard({
  cv,
  loading = false,
}: AgentContextCardProps) {
  if (loading) {
    return (
      <div className="rounded-xl border bg-card p-6 shadow-sm">
        <p className="text-sm text-muted-foreground">
          Chargement des informations de l'agent...
        </p>
      </div>
    );
  }

  if (!cv) {
    return (
      <div className="rounded-xl border border-dashed bg-muted/20 p-6 text-center text-sm text-muted-foreground">
        Sélectionnez un agent pour afficher son contexte administratif.
      </div>
    );
  }

  const {
    agent,
    situation_administrative,
    affectation,
    occupation,
  } = cv;

  return (
    <div className="overflow-hidden rounded-xl border bg-card shadow-sm">

      <div className="border-b bg-muted/30 px-6 py-5">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
            <User className="h-6 w-6 text-primary" />
          </div>

          <div className="flex-1">
            <h3 className="text-lg font-semibold">
              {agent.nom} {agent.prenom}
            </h3>

            <p className="text-sm text-muted-foreground">
              {agent.matricule || agent.numero_solde}
            </p>
          </div>

          <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">
            {situation_administrative?.position_administrative?.libelle ??
              "Sans position"}
          </span>
        </div>
      </div>

      <div className="grid gap-6 p-6 lg:grid-cols-2">

        <div className="space-y-3">
          <div className="flex items-center gap-2 font-semibold">
            <Shield className="h-4 w-4" />
            Situation administrative
          </div>

          <InfoItem
            label="Corps"
            value={situation_administrative?.corps?.libelle}
          />

          <InfoItem
            label="Grade"
            value={situation_administrative?.grade?.libelle}
          />

          <InfoItem
            label="Classe"
            value={situation_administrative?.classe?.libelle}
          />

          <InfoItem
            label="Échelon"
            value={situation_administrative?.echelon?.libelle}
          />
        </div>

        <div className="space-y-3">
          <div className="flex items-center gap-2 font-semibold">
            <Building2 className="h-4 w-4" />
            Affectation
          </div>

          <InfoItem
            label="Structure"
            value={affectation?.structure?.nom}
          />

          <InfoItem
            label="Unité"
            value={affectation?.unite?.nom}
          />

          <InfoItem
            label="Poste"
            value={affectation?.poste?.libelle}
          />

          <InfoItem
            label="Occupation"
            value={occupation?.poste?.libelle}
          />
        </div>

      </div>
    </div>
  );
}