// src/components/dashboard/sections/CarriereSection.tsx

"use client";

import DashboardSection from "../DashboardSection";
import VerticalBarChart from "../charts/VerticalBarChart";
import LineChart from "../charts/LineChart";

interface Repartition {
  code: string;
  libelle: string;
  nombre: number;
}

interface Evolution {
  libelle: string;
  valeur: number;
}

interface CarriereSectionProps {
  statistiques: {
    mouvements_carriere: {
      total: number;
      par_type: Repartition[];
    };
    evolution?: Evolution[];
  };
}

const toChartData = (data: Repartition[]) =>
  data.map(({ libelle, nombre }) => ({
    libelle,
    valeur: nombre,
  }));

export default function CarriereSection({
  statistiques,
}: CarriereSectionProps) {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <DashboardSection
        title="Mouvements de carrière"
        description={`${statistiques.mouvements_carriere.total} mouvements enregistrés`}
      >
        <VerticalBarChart
          data={toChartData(
            statistiques.mouvements_carriere.par_type
          )}
        />
      </DashboardSection>

      <DashboardSection
        title="Évolution"
        description="Évolution des mouvements"
      >
        <LineChart
          data={statistiques.evolution ?? []}
        />
      </DashboardSection>
    </div>
  );
}