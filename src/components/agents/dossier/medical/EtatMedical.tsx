"use client";

import {
  AlertCircle,
  CheckCircle2,
  ShieldAlert,
} from "lucide-react";

import { Card } from "@/components/ui";
import { EtatMedical as EtatMedicalType } from "@/services/agent.service";

interface EtatMedicalProps {
  etat: EtatMedicalType;
}

const CONFIG = {
  NORMAL: {
    icon: CheckCircle2,
    className:
      "border-green-200 bg-green-50 text-green-800",
    titre: "Aucun état médical particulier",
    message:
      "Aucune restriction ou inaptitude médicale active.",
  },

  RESTRICTION_ACTIVE: {
    icon: AlertCircle,
    className:
      "border-amber-200 bg-amber-50 text-amber-800",
    titre: "Restriction médicale active",
    message:
      "L'agent est soumis à une restriction médicale.",
  },

  INAPTITUDE_ACTIVE: {
    icon: ShieldAlert,
    className:
      "border-red-200 bg-red-50 text-red-800",
    titre: "Inaptitude médicale",
    message:
      "L'agent est actuellement déclaré inapte.",
  },
} as const;

export default function EtatMedical({
  etat,
}: EtatMedicalProps) {
  const config = CONFIG[etat.statut];

  const Icon = config.icon;

  return (
    <Card className={`border ${config.className}`}>
      <div className="flex items-start gap-4 p-6">
        <Icon className="mt-1 h-7 w-7 flex-shrink-0" />

        <div className="flex-1 space-y-2">
          <h3 className="text-lg font-semibold">
            {config.titre}
          </h3>

          <p>{config.message}</p>

          {etat.evenement && (
            <div className="mt-4 space-y-1 text-sm">
              <p>
                <strong>Date d'effet :</strong>{" "}
                {etat.evenement.date_effet}
              </p>

              {etat.evenement.reference_acte && (
                <p>
                  <strong>Référence :</strong>{" "}
                  {etat.evenement.reference_acte}
                </p>
              )}

              {etat.evenement.objet && (
                <p>
                  <strong>Objet :</strong>{" "}
                  {etat.evenement.objet}
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </Card>
  );
}