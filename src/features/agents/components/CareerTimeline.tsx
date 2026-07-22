import {
  EvenementCarriereCV,
} from "@/services/agent.service";

import { Card } from "@/components/ui/Card";
import { Briefcase } from "lucide-react";

interface CareerTimelineProps {
  evenements: EvenementCarriereCV[];
}

export default function CareerTimeline({
  evenements,
}: CareerTimelineProps) {
  return (
    <Card className="p-6">
      <div className="mb-8">
        <h2 className="text-lg font-semibold">
          Parcours de carrière
        </h2>

        <p className="text-sm text-muted-foreground">
          Chronologie des événements de carrière de l'agent
        </p>
      </div>

      {evenements.length === 0 ? (
        <p className="text-sm text-muted-foreground">
          Aucun événement de carrière enregistré.
        </p>
      ) : (
        <div className="relative">
          {/* Ligne verticale */}
          <div className="absolute bottom-0 left-5 top-0 w-px bg-border" />

          <div className="space-y-8">
            {evenements.map((evenement) => (
              <div
                key={evenement.id}
                className="relative flex gap-5"
              >
                {/* Icône */}
                <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border bg-background">
                  <Briefcase className="h-4 w-4" />
                </div>

                {/* Contenu */}
                <div className="min-w-0 flex-1 pb-2">
                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                    <div>
                      <h3 className="font-semibold">
                        {evenement.type_evenement}
                      </h3>

                      {evenement.objet && (
                        <p className="mt-1 text-sm">
                          {evenement.objet}
                        </p>
                      )}
                    </div>

                    <p className="shrink-0 text-sm font-medium">
                      {evenement.date_effet}
                    </p>
                  </div>

                  {evenement.description && (
                    <p className="mt-3 text-sm text-muted-foreground">
                      {evenement.description}
                    </p>
                  )}

                  <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-xs text-muted-foreground">
                    {evenement.reference_acte && (
                      <span>
                        Référence : {evenement.reference_acte}
                      </span>
                    )}

                    <span>
                      Position : {evenement.position_administrative}
                    </span>

                    <span>
                      Statut : {evenement.statut}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </Card>
  );
}