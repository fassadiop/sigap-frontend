"use client";

import StatCard from "@/components/sgcp/StatCard";
import { useDashboard } from "@/features/dashboard/hooks/useDashboard";
import RecentEvents from "@/features/dashboard/components/RecentEvents";
import DashboardAlerts from "@/features/dashboard/components/DashboardAlerts";
import DashboardStatistics from "@/features/dashboard/components/DashboardStatistics";

import {
  Users,
  Briefcase,
  CalendarDays,
  FolderOpen,
} from "lucide-react";

export default function DashboardPage() {
  const { data, isLoading, isError } = useDashboard();

  if (isLoading) {
    return (
      <p className="text-sm text-muted-foreground">
        Chargement du tableau de bord...
      </p>
    );
  }

  if (isError) {
    return (
      <p className="text-sm text-destructive">
        Impossible de charger les données du tableau de bord.
      </p>
    );
  }

  if (!data) {
    return (
      <p className="text-sm text-muted-foreground">
        Aucune donnée disponible.
      </p>
    );
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Agents"
          value={data.kpi.agents}
          icon={<Users className="h-8 w-8" />}
          description="Agents enregistrés"
        />

        <StatCard
          title="Événements"
          value={data.kpi.evenements}
          icon={<Briefcase className="h-8 w-8" />}
          description="Historique de carrière"
        />

        <StatCard
          title="Congés"
          value={data.kpi.conges}
          icon={<CalendarDays className="h-8 w-8" />}
          description="Congés en cours"
        />

        <StatCard
          title="Documents"
          value={data.kpi.documents}
          icon={<FolderOpen className="h-8 w-8" />}
          description="Pièces justificatives"
        />
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <RecentEvents
            evenements={data.derniers_evenements}
          />
        </div>

        <DashboardAlerts
          alertes={data.alertes}
        />
      </div>

      <DashboardStatistics
        statistiques={data.statistiques}
      />
    </div>
  );
}