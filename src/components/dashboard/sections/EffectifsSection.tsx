// src/components/dashboard/sections/EffectifsSection.tsx

"use client";

import DashboardSection from "../DashboardSection";
import DonutChart from "../charts/DonutChart";
import HorizontalBarChart from "../charts/HorizontalBarChart";

interface Repartition {
  code: string;
  libelle: string;
  nombre: number;
}

interface EffectifsSectionProps {
  statistiques: {
    effectifs: {
      total_agents: number;
      agents_actifs: number;
      par_sexe: Repartition[];
      par_statut: Repartition[];
      par_position_administrative: Repartition[];
    };
  };
}

const toChartData = (data: Repartition[]) =>
  data.map(({ libelle, nombre }) => ({
    libelle,
    valeur: nombre,
  }));

export default function EffectifsSection({
  statistiques,
}: EffectifsSectionProps) {
  const { effectifs } = statistiques;

  return (
    <div className="grid gap-6 xl:grid-cols-3">
      <DashboardSection
        title="Répartition par sexe"
        description="Effectif des agents"
      >
        <DonutChart
          data={toChartData(effectifs.par_sexe)}
        />
      </DashboardSection>

      <DashboardSection
        title="Statut des agents"
        description="Répartition par statut"
      >
        <DonutChart
          data={toChartData(effectifs.par_statut)}
        />
      </DashboardSection>

      <DashboardSection
        title="Position administrative"
        description="Situation actuelle"
      >
        <HorizontalBarChart
          data={toChartData(effectifs.par_position_administrative)}
        />
      </DashboardSection>
    </div>
  );
}