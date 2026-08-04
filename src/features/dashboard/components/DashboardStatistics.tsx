"use client";

import EffectifsSection from "@/components/dashboard/sections/EffectifsSection";
import AdministrationSection from "@/components/dashboard/sections/AdministrationSection";
import OrganisationSection from "@/components/dashboard/sections/OrganisationSection";
import CarriereSection from "@/components/dashboard/sections/CarriereSection";
import CongesSection from "@/components/dashboard/sections/CongesSection";

interface Repartition {
  code: string;
  libelle: string;
  nombre: number;
}

interface DashboardStatisticsProps {
  statistiques: any;
}

export default function DashboardStatistics({
  statistiques,
}: DashboardStatisticsProps) {
  return (
    <div className="space-y-8">
      <EffectifsSection
        statistiques={statistiques}
      />

      <AdministrationSection
        statistiques={statistiques}
      />

      <OrganisationSection
        statistiques={statistiques}
      />

      <CarriereSection
        statistiques={statistiques}
      />

      <CongesSection
        statistiques={statistiques}
      />
    </div>
  );
}