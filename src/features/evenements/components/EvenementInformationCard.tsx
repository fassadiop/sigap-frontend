// src/features/evenements/components/EvenementInformationCard.tsx

"use client";

import {
  CalendarDays,
  CalendarRange,
  Briefcase,
  MapPin,
} from "lucide-react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";

interface Props {
  typeEvenement: string;

  dateEffet: string;

  dateFin?: string | null;

  positionAdministrative?: string | null;

  observations?: string | null;
}

export default function EvenementInformationCard({
  typeEvenement,
  dateEffet,
  dateFin,
  positionAdministrative,
  observations,
}: Props) {
  return (
    <Card>

      <CardHeader>

        <CardTitle className="flex items-center gap-2">

          <Briefcase className="h-5 w-5 text-primary" />

          Informations de l'événement

        </CardTitle>

      </CardHeader>

      <CardContent className="space-y-6">

        <div className="grid gap-6 md:grid-cols-2">

          <InfoItem
            icon={<Briefcase className="h-4 w-4" />}
            label="Type d'événement"
            value={typeEvenement}
          />

          <InfoItem
            icon={<MapPin className="h-4 w-4" />}
            label="Position administrative"
            value={positionAdministrative}
          />

          <InfoItem
            icon={<CalendarDays className="h-4 w-4" />}
            label="Date d'effet"
            value={dateEffet}
          />

          <InfoItem
            icon={<CalendarRange className="h-4 w-4" />}
            label="Date de fin"
            value={dateFin}
          />

        </div>

        <div>

          <p className="mb-2 text-sm font-medium">
            Observations
          </p>

          <div className="min-h-28 whitespace-pre-line rounded-lg border bg-muted/20 p-4">

            {observations || "-"}

          </div>

        </div>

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