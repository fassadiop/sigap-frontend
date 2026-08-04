// src/components/dashboard/sections/CongesSection.tsx

"use client";

import DashboardSection from "../DashboardSection";
import DonutChart from "../charts/DonutChart";

interface Repartition {
  code: string;
  libelle: string;
  nombre: number;
}

interface CongesSectionProps {
  statistiques: {
    conges_absences: {
      decisions_conge: {
        total: number;
        par_type: Repartition[];
      };
      conges: {
        total: number;
        par_type: Repartition[];
      };
      absences: {
        total: number;
        par_type: Repartition[];
      };
    };
  };
}

const toChartData = (data: Repartition[]) =>
  data.map(({ libelle, nombre }) => ({
    libelle,
    valeur: nombre,
  }));

export default function CongesSection({
  statistiques,
}: CongesSectionProps) {
  const { conges_absences } = statistiques;

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <DashboardSection
        title="Décisions de congé"
        description={`${conges_absences.decisions_conge.total} décision(s)`}
      >
        <DonutChart
          data={toChartData(
            conges_absences.decisions_conge.par_type
          )}
        />
      </DashboardSection>

      <DashboardSection
        title="Congés"
        description={`${conges_absences.conges.total} congé(s)`}
      >
        <DonutChart
          data={toChartData(
            conges_absences.conges.par_type
          )}
        />
      </DashboardSection>

      <DashboardSection
        title="Absences"
        description={`${conges_absences.absences.total} absence(s)`}
      >
        <DonutChart
          data={toChartData(
            conges_absences.absences.par_type
          )}
        />
      </DashboardSection>
    </div>
  );
}