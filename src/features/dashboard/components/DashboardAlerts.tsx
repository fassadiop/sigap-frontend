import { DashboardAlertes } from "@/services/dashboard.service";
import { Card } from "@/components/ui/Card";
import { AlertTriangle } from "lucide-react";

interface DashboardAlertsProps {
  alertes: DashboardAlertes;
}

interface AlertItem {
  id: string;
  type: string;
  agent: string;
  detail: string;
  dateFin: string;
}

export default function DashboardAlerts({
  alertes,
}: DashboardAlertsProps) {
  const items: AlertItem[] = [
    ...alertes.interims.map((alerte) => ({
      id: `interim-${alerte.id}`,
      type: "Intérim",
      agent: `${alerte.agent.prenom} ${alerte.agent.nom}`,
      detail: alerte.poste.libelle,
      dateFin: alerte.date_fin,
    })),

    ...alertes.mises_disposition.map((alerte) => ({
      id: `mise-disposition-${alerte.id}`,
      type: "Mise à disposition",
      agent: `${alerte.agent.prenom} ${alerte.agent.nom}`,
      detail:
        alerte.organisme_accueil ||
        alerte.unite?.libelle ||
        alerte.structure?.libelle ||
        "Organisme non renseigné",
      dateFin: alerte.date_fin,
    })),

    ...alertes.disponibilites.map((alerte) => ({
      id: `disponibilite-${alerte.id}`,
      type: "Disponibilité",
      agent: `${alerte.agent.prenom} ${alerte.agent.nom}`,
      detail: alerte.motif,
      dateFin: alerte.date_fin,
    })),

    ...alertes.conges.map((alerte) => ({
      id: `conge-${alerte.id}`,
      type: "Congé",
      agent: `${alerte.agent.prenom} ${alerte.agent.nom}`,
      detail: alerte.decision_conge.type_conge.libelle,
      dateFin: alerte.date_reprise,
    })),

    ...alertes.detachements.map((alerte) => ({
      id: `detachement-${alerte.id}`,
      type: "Détachement",
      agent: `${alerte.agent.prenom} ${alerte.agent.nom}`,
      detail:
        alerte.organisme_accueil ||
        alerte.unite?.libelle ||
        alerte.structure?.libelle ||
        "Organisme non renseigné",
      dateFin: alerte.date_fin,
    })),
  ];

  return (
    <Card className="p-6">
      <div className="mb-6 flex items-start gap-3">
        <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" />

        <div>
          <h2 className="text-lg font-semibold">
            Alertes RH
          </h2>

          <p className="text-sm text-muted-foreground">
            Situations arrivant prochainement à échéance
          </p>
        </div>
      </div>

      {items.length === 0 ? (
        <p className="text-sm text-muted-foreground">
          Aucune alerte en cours.
        </p>
      ) : (
        <div className="space-y-4">
          {items.map((item) => (
            <div
              key={item.id}
              className="border-b pb-4 last:border-b-0 last:pb-0"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-sm font-semibold">
                    {item.type}
                  </p>

                  <p className="mt-1 text-sm font-medium">
                    {item.agent}
                  </p>

                  <p className="mt-1 truncate text-xs text-muted-foreground">
                    {item.detail}
                  </p>
                </div>

                <div className="shrink-0 text-right">
                  <p className="text-xs text-muted-foreground">
                    {item.type === "Congé"
                      ? "Reprise"
                      : "Échéance"}
                  </p>

                  <p className="mt-1 text-sm font-medium">
                    {item.dateFin}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}