// src/features/evenements/components/AgentSummaryCard.tsx

"use client";

import {
  Building2,
  Briefcase,
  GraduationCap,
  Landmark,
  UserRound,
} from "lucide-react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";

interface Props {
  agent: {
    matricule: string;

    nom: string;

    prenom: string;

    corps?: string | null;

    grade?: string | null;

    classe?: string | null;

    echelon?: string | null;

    position?: string | null;

    structure?: string | null;

    poste?: string | null;
  };
}

export default function AgentSummaryCard({
  agent,
}: Props) {
  return (
    <Card>

      <CardHeader>

        <CardTitle className="flex items-center gap-2">

          <UserRound className="h-5 w-5 text-primary" />

          Informations de l'agent

        </CardTitle>

      </CardHeader>

      <CardContent>

        <div className="flex items-center gap-4 rounded-lg border bg-muted/20 p-4">

          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">

            <UserRound className="h-8 w-8 text-primary" />

          </div>

          <div>

            <h3 className="text-xl font-semibold">

              {agent.prenom} {agent.nom}

            </h3>

            <p className="text-muted-foreground">

              Matricule : {agent.matricule}

            </p>

          </div>

        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">

          <InfoItem
            icon={<Landmark className="h-4 w-4" />}
            label="Corps"
            value={agent.corps}
          />

          <InfoItem
            icon={<GraduationCap className="h-4 w-4" />}
            label="Grade"
            value={agent.grade}
          />

          <InfoItem
            icon={<GraduationCap className="h-4 w-4" />}
            label="Classe"
            value={agent.classe}
          />

          <InfoItem
            icon={<GraduationCap className="h-4 w-4" />}
            label="Échelon"
            value={agent.echelon}
          />

          <InfoItem
            icon={<Building2 className="h-4 w-4" />}
            label="Structure"
            value={agent.structure}
          />

          <InfoItem
            icon={<Briefcase className="h-4 w-4" />}
            label="Poste"
            value={agent.poste}
          />

        </div>

        {agent.position && (

          <div className="mt-6 rounded-lg border border-primary/20 bg-primary/5 p-4">

            <p className="text-sm text-muted-foreground">

              Position administrative

            </p>

            <p className="mt-1 font-semibold text-primary">

              {agent.position}

            </p>

          </div>

        )}

      </CardContent>

    </Card>
  );
}

interface InfoItemProps {
  icon: React.ReactNode;

  label: string;

  value?: string | null;
}

function InfoItem({
  icon,
  label,
  value,
}: InfoItemProps) {
  return (
    <div className="rounded-lg border p-4">

      <div className="mb-2 flex items-center gap-2 text-sm font-medium">

        {icon}

        {label}

      </div>

      <div className="font-medium">

        {value || "-"}

      </div>

    </div>
  );
}