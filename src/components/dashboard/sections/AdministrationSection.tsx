// src/components/dashboard/sections/AdministrationSection.tsx

"use client";

import DashboardSection from "../DashboardSection";
import HorizontalBarChart from "../charts/HorizontalBarChart";

interface Repartition {
  code: string;
  libelle: string;
  nombre: number;
}

interface AdministrationSectionProps {
  statistiques: {
    repartition_administrative: {
      par_corps: Repartition[];
      par_grade: Repartition[];
      par_classe: Repartition[];
      par_echelon: Repartition[];
    };
  };
}

const toChartData = (data: Repartition[]) =>
  data.map(({ libelle, nombre }) => ({
    libelle,
    valeur: nombre,
  }));

export default function AdministrationSection({
  statistiques,
}: AdministrationSectionProps) {
  const { repartition_administrative } = statistiques;

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <DashboardSection
        title="Corps"
        description="Répartition des agents par corps"
      >
        <HorizontalBarChart
          data={toChartData(
            repartition_administrative.par_corps
          )}
        />
      </DashboardSection>

      <DashboardSection
        title="Grades"
        description="Répartition des agents par grade"
      >
        <HorizontalBarChart
          data={toChartData(
            repartition_administrative.par_grade
          )}
        />
      </DashboardSection>

      <DashboardSection
        title="Classes"
        description="Répartition des agents par classe"
      >
        <HorizontalBarChart
          data={toChartData(
            repartition_administrative.par_classe
          )}
        />
      </DashboardSection>

      <DashboardSection
        title="Échelons"
        description="Répartition des agents par échelon"
      >
        <HorizontalBarChart
          data={toChartData(
            repartition_administrative.par_echelon
          )}
        />
      </DashboardSection>
    </div>
  );
}