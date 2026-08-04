"use client";

import { CalendarDays, FileText } from "lucide-react";

import { Card } from "@/components/ui/Card";
import { HistoriqueMedical as HistoriqueMedicalType } from "@/services/agent.service";

interface Props {
  historique: HistoriqueMedicalType[];
}

const EVENT_CONFIG = {
  CONGE_MALADIE: {
    label: "Congé maladie",
    className: "bg-blue-100 text-blue-800",
  },

  CONGE_MATERNITE: {
    label: "Congé maternité",
    className: "bg-pink-100 text-pink-800",
  },

  RESTRICTION_MEDICALE: {
    label: "Restriction médicale",
    className: "bg-amber-100 text-amber-800",
  },

  INAPTITUDE_MEDICALE: {
    label: "Inaptitude médicale",
    className: "bg-red-100 text-red-800",
  },

  ACCIDENT_TRAVAIL: {
    label: "Accident du travail",
    className: "bg-orange-100 text-orange-800",
  },
} as const;

export default function HistoriqueMedical({
  historique,
}: Props) {
  if (historique.length === 0) {
    return (
      <Card className="p-8">
        <div className="text-center text-muted-foreground">
          Aucun événement médical.
        </div>
      </Card>
    );
  }

  return (
    <div className="relative ml-4 border-l-2 border-border pl-8">
      {historique.map((item) => {
        const config =
          EVENT_CONFIG[
            item.evenement.type_evenement.code as keyof typeof EVENT_CONFIG
          ];

        return (
          <div
            key={item.evenement.id}
            className="relative mb-8"
          >
            {/* Point de la timeline */}
            <div className="absolute -left-[42px] top-6 h-4 w-4 rounded-full border-4 border-background bg-primary" />

            <Card className="border shadow-sm">
              <div className="space-y-5 p-6">

                {/* En-tête */}
                <div className="space-y-3">

                  <div className="flex flex-wrap items-center gap-3">

                    <h3 className="text-lg font-semibold">
                      {item.evenement.type_evenement.libelle}
                    </h3>

                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${config.className}`}
                    >
                      {config.label}
                    </span>

                  </div>

                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <CalendarDays className="h-4 w-4" />
                    {item.evenement.date_effet}
                  </div>

                </div>

                {/* Informations administratives */}
                <div className="grid gap-4 md:grid-cols-2">

                  {item.evenement.reference_acte && (
                    <div>
                      <p className="text-xs uppercase text-muted-foreground">
                        Référence
                      </p>

                      <p className="font-medium">
                        {item.evenement.reference_acte}
                      </p>
                    </div>
                  )}

                  {item.evenement.statut && (
                    <div>
                      <p className="text-xs uppercase text-muted-foreground">
                        Statut
                      </p>

                      <p className="font-medium">
                        {item.evenement.statut.libelle}
                      </p>
                    </div>
                  )}

                </div>

                {/* Objet */}
                {item.evenement.objet && (
                  <div>
                    <p className="text-xs uppercase text-muted-foreground">
                      Objet
                    </p>

                    <p className="font-medium">
                      {item.evenement.objet}
                    </p>
                  </div>
                )}

                {/* Observation */}
                {item.evenement.observation && (
                  <div className="rounded-lg bg-muted p-4">
                    <p className="text-xs uppercase text-muted-foreground mb-2">
                      Observation
                    </p>

                    <p className="text-sm">
                      {item.evenement.observation}
                    </p>
                  </div>
                )}

                {/* Documents */}
                {item.documents.length > 0 && (
                  <div className="border-t pt-5">

                    <h4 className="mb-4 text-sm font-semibold">
                      Documents associés
                    </h4>

                    <div className="space-y-3">

                      {item.documents.map((document) => (
                        <div
                          key={document.id}
                          className="flex items-center gap-3 rounded-lg border p-3"
                        >
                          <FileText className="h-5 w-5 text-primary" />

                          <div className="flex-1">

                            <p className="font-medium">
                              {document.type_document.libelle}
                            </p>

                            {document.numero_document && (
                              <p className="text-xs text-muted-foreground">
                                {document.numero_document}
                              </p>
                            )}

                          </div>

                        </div>
                      ))}

                    </div>

                  </div>
                )}

              </div>
            </Card>
          </div>
        );
      })}
    </div>
  );
}