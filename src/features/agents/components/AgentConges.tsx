import { CalendarDays } from "lucide-react";

import { Card } from "@/components/ui/Card";
import { useAgentConges } from "@/features/agents/hooks/useAgentConges";

interface AgentCongesProps {
  agentId: number;
}

export default function AgentConges({
  agentId,
}: AgentCongesProps) {
  const {
    data,
    isLoading,
    isError,
  } = useAgentConges(agentId);

  if (isLoading) {
    return (
      <Card className="p-6">
        <p className="text-sm text-muted-foreground">
          Chargement des congés...
        </p>
      </Card>
    );
  }

  if (isError) {
    return (
      <Card className="p-6">
        <p className="text-sm text-destructive">
          Impossible de charger les congés de l'agent.
        </p>
      </Card>
    );
  }

  if (!data || data.decisions.length === 0) {
    return (
      <Card className="p-10">
        <div className="text-center">
          <CalendarDays className="mx-auto h-8 w-8 text-muted-foreground" />

          <h2 className="mt-4 text-lg font-semibold">
            Aucun congé
          </h2>

          <p className="mt-2 text-sm text-muted-foreground">
            Aucune décision de congé n'est enregistrée
            pour cet agent.
          </p>
        </div>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold">
          Congés
        </h2>

        <p className="mt-1 text-sm text-muted-foreground">
          Droits accordés, consommations et historique
          des mouvements
        </p>
      </div>

      {data.decisions.map((decision) => (
        <Card
          key={decision.id}
          className="p-6"
        >
          {/* En-tête décision */}
          <div className="flex flex-col justify-between gap-4 border-b pb-5 md:flex-row md:items-start">
            <div>
              <h3 className="text-lg font-semibold">
                {decision.type_conge.libelle}
              </h3>

              <p className="mt-1 text-sm text-muted-foreground">
                Date d'effet : {decision.date_effet}
              </p>

              {decision.date_decision && (
                <p className="mt-1 text-sm text-muted-foreground">
                  Date de décision : {decision.date_decision}
                </p>
              )}
            </div>

            <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium">
              {decision.est_soldee
                ? "Décision soldée"
                : "Droit en cours"}
            </span>
          </div>

          {/* Synthèse décision */}
          <div className="grid gap-4 py-6 sm:grid-cols-3">
            <div className="rounded-lg border p-4">
              <p className="text-xs text-muted-foreground">
                Jours accordés
              </p>

              <p className="mt-2 text-2xl font-semibold">
                {decision.nombre_jours_accordes}
              </p>
            </div>

            <div className="rounded-lg border p-4">
              <p className="text-xs text-muted-foreground">
                Jours consommés
              </p>

              <p className="mt-2 text-2xl font-semibold">
                {decision.nombre_jours_consommes}
              </p>
            </div>

            <div className="rounded-lg border p-4">
              <p className="text-xs text-muted-foreground">
                Reliquat décision
              </p>

              <p className="mt-2 text-2xl font-semibold">
                {decision.reliquat_decision}
              </p>
            </div>
          </div>

          {/* Compteur */}
          <div className="border-t pt-6">
            <h4 className="font-semibold">
              Compteur de congé
            </h4>

            {decision.compteur ? (
              <div className="mt-4 grid gap-4 sm:grid-cols-3">
                <div>
                  <p className="text-xs text-muted-foreground">
                    Jours crédités
                  </p>

                  <p className="mt-1 font-medium">
                    {decision.compteur.jours_credites}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-muted-foreground">
                    Jours débités
                  </p>

                  <p className="mt-1 font-medium">
                    {decision.compteur.jours_debites}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-muted-foreground">
                    Reliquat compteur
                  </p>

                  <p className="mt-1 font-medium">
                    {decision.compteur.reliquat}
                  </p>
                </div>
              </div>
            ) : (
              <p className="mt-3 text-sm text-muted-foreground">
                Aucun compteur associé à cette décision.
              </p>
            )}
          </div>

          {/* Périodes de jouissance */}
          <div className="mt-6 border-t pt-6">
            <h4 className="font-semibold">
              Périodes de jouissance
            </h4>

            {decision.conges.length === 0 ? (
              <p className="mt-3 text-sm text-muted-foreground">
                Aucune période de jouissance enregistrée.
              </p>
            ) : (
              <div className="mt-4 space-y-3">
                {decision.conges.map((conge) => (
                  <div
                    key={conge.id}
                    className="flex flex-col justify-between gap-2 rounded-lg border p-4 sm:flex-row sm:items-center"
                  >
                    <div>
                      <p className="text-sm font-medium">
                        Du {conge.date_cessation_service}
                        {" "}au{" "}
                        {conge.date_reprise}
                      </p>

                      <p className="mt-1 text-xs text-muted-foreground">
                        Tranche {conge.numero_tranche}
                        {conge.est_fractionnement
                          ? " · Congé fractionné"
                          : ""}
                      </p>
                    </div>

                    <p className="text-sm font-semibold">
                      {conge.nombre_jours} jour
                      {conge.nombre_jours > 1 ? "s" : ""}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Mouvements */}
          <div className="mt-6 border-t pt-6">
            <h4 className="font-semibold">
              Historique du compteur
            </h4>

            {decision.mouvements.length === 0 ? (
              <p className="mt-3 text-sm text-muted-foreground">
                Aucun mouvement enregistré.
              </p>
            ) : (
              <div className="mt-4 divide-y">
                {decision.mouvements.map((mouvement) => (
                  <div
                    key={mouvement.id}
                    className="flex flex-col justify-between gap-3 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-start"
                  >
                    <div>
                      <p className="text-sm font-medium">
                        {mouvement.type_mouvement}
                      </p>

                      <p className="mt-1 text-xs text-muted-foreground">
                        {mouvement.date_mouvement}
                      </p>

                      {mouvement.observation && (
                        <p className="mt-2 text-sm text-muted-foreground">
                          {mouvement.observation}
                        </p>
                      )}
                    </div>

                    <p className="shrink-0 text-sm font-semibold">
                      {mouvement.impact > 0 ? "+" : ""}
                      {mouvement.impact} jour
                      {Math.abs(mouvement.impact) > 1 ? "s" : ""}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </Card>
      ))}
    </div>
  );
}