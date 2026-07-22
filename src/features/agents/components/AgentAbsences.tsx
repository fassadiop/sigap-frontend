import {
  CalendarClock,
  CalendarDays,
  MinusCircle,
} from "lucide-react";

import { Card } from "@/components/ui/Card";
import { useAgentAbsences } from "@/features/agents/hooks/useAgentAbsences";

interface AgentAbsencesProps {
  agentId: number;
}

export default function AgentAbsences({
  agentId,
}: AgentAbsencesProps) {
  const {
    data,
    isLoading,
    isError,
  } = useAgentAbsences(agentId);

  if (isLoading) {
    return (
      <Card className="p-6">
        <p className="text-sm text-muted-foreground">
          Chargement des absences...
        </p>
      </Card>
    );
  }

  if (isError) {
    return (
      <Card className="p-6">
        <p className="text-sm text-destructive">
          Impossible de charger les absences de l'agent.
        </p>
      </Card>
    );
  }

  if (!data || data.absences.length === 0) {
    return (
      <Card className="p-10">
        <div className="text-center">
          <CalendarClock className="mx-auto h-8 w-8 text-muted-foreground" />

          <h2 className="mt-4 text-lg font-semibold">
            Aucune absence
          </h2>

          <p className="mt-2 text-sm text-muted-foreground">
            Aucune autorisation d'absence n'est enregistrée
            pour cet agent.
          </p>
        </div>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div>
        <h2 className="text-xl font-semibold">
          Absences
        </h2>

        <p className="mt-1 text-sm text-muted-foreground">
          Synthèse et historique des autorisations d'absence
        </p>
      </div>

      {/* Indicateurs */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">
                Nombre d'absences
              </p>

              <p className="mt-2 text-3xl font-semibold">
                {data.nombre_absences}
              </p>
            </div>

            <CalendarClock className="h-6 w-6 text-muted-foreground" />
          </div>
        </Card>

        <Card className="p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">
                Jours d'absence
              </p>

              <p className="mt-2 text-3xl font-semibold">
                {data.total_jours_absence}
              </p>
            </div>

            <CalendarDays className="h-6 w-6 text-muted-foreground" />
          </div>
        </Card>

        <Card className="p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">
                Jours déductibles
              </p>

              <p className="mt-2 text-3xl font-semibold">
                {data.total_jours_deductibles}
              </p>
            </div>

            <MinusCircle className="h-6 w-6 text-muted-foreground" />
          </div>
        </Card>
      </div>

      {/* Historique */}
      <Card className="p-6">
        <div className="mb-6">
          <h3 className="text-lg font-semibold">
            Historique des absences
          </h3>

          <p className="mt-1 text-sm text-muted-foreground">
            Autorisations d'absence enregistrées pour l'agent
          </p>
        </div>

        <div className="divide-y">
          {data.absences.map((absence) => (
            <div
              key={absence.id}
              className="py-5 first:pt-0 last:pb-0"
            >
              <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <h4 className="font-semibold">
                      {absence.type_absence.libelle}
                    </h4>

                    {absence.jours_deductibles > 0 && (
                      <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium">
                        {absence.jours_deductibles} jour
                        {absence.jours_deductibles > 1 ? "s" : ""} déductible
                        {absence.jours_deductibles > 1 ? "s" : ""}
                      </span>
                    )}
                  </div>

                  <p className="mt-2 text-sm text-muted-foreground">
                    Du {absence.date_debut} au {absence.date_fin}
                  </p>

                  {absence.motif && (
                    <p className="mt-3 text-sm">
                      {absence.motif}
                    </p>
                  )}
                </div>

                <div className="shrink-0 text-left md:text-right">
                  <p className="text-lg font-semibold">
                    {absence.nombre_jours} jour
                    {absence.nombre_jours > 1 ? "s" : ""}
                  </p>

                  <p className="mt-1 text-xs text-muted-foreground">
                    Date d'effet : {absence.date_effet}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}