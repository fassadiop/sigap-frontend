// src/components/dashboard/sections/OrganisationSection.tsx

"use client";

import DashboardSection from "../DashboardSection";
import HorizontalBarChart from "../charts/HorizontalBarChart";

interface Repartition {
  code: string;
  libelle: string;
  nombre: number;
}

interface OrganisationSectionProps {
  statistiques: {
    repartition_organisationnelle: {
      par_structure: Repartition[];
      par_unite: Repartition[];
      par_poste: Repartition[];
    };
  };
}

const toChartData = (data: Repartition[]) =>
  data.map(({ libelle, nombre }) => ({
    libelle,
    valeur: nombre,
  }));

export default function OrganisationSection({
  statistiques,
}: OrganisationSectionProps) {
  const { repartition_organisationnelle } = statistiques;

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <DashboardSection
        title="Structures"
        description="Répartition des agents par structure"
      >
        <HorizontalBarChart
          data={toChartData(
            repartition_organisationnelle.par_structure
          )}
        />
      </DashboardSection>

      <DashboardSection
        title="Unités"
        description="Répartition des agents par unité"
      >
        <HorizontalBarChart
          data={toChartData(
            repartition_organisationnelle.par_unite
          )}
        />
      </DashboardSection>

      <DashboardSection
        title="Postes"
        description="Répartition des agents par poste"
      >
        <HorizontalBarChart
          data={toChartData(
            repartition_organisationnelle.par_poste
          )}
        />
      </DashboardSection>

    </div>
  );
}