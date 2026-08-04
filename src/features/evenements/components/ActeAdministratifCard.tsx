// src/features/evenements/components/ActeAdministratifCard.tsx

"use client";

import {
  FileText,
  Hash,
  ScrollText,
} from "lucide-react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";

interface Props {
  reference?: string | null;

  objet?: string | null;

  description?: string | null;
}

export default function ActeAdministratifCard({
  reference,
  objet,
  description,
}: Props) {
  return (
    <Card>

      <CardHeader>

        <CardTitle className="flex items-center gap-2">

          <FileText className="h-5 w-5 text-primary" />

          Acte administratif

        </CardTitle>

      </CardHeader>

      <CardContent className="space-y-6">

        <div className="grid gap-6 md:grid-cols-2">

          <div>

            <div className="mb-2 flex items-center gap-2 text-sm font-medium">

              <Hash className="h-4 w-4 text-muted-foreground" />

              Référence

            </div>

            <div className="rounded-lg border bg-muted/30 px-4 py-3">

              {reference || "-"}

            </div>

          </div>

          <div>

            <div className="mb-2 flex items-center gap-2 text-sm font-medium">

              <ScrollText className="h-4 w-4 text-muted-foreground" />

              Objet

            </div>

            <div className="rounded-lg border bg-muted/30 px-4 py-3">

              {objet || "-"}

            </div>

          </div>

        </div>

        <div>

          <div className="mb-2 text-sm font-medium">

            Description

          </div>

          <div className="min-h-32 whitespace-pre-line rounded-lg border bg-muted/30 p-4">

            {description || "Aucune description."}

          </div>

        </div>

      </CardContent>

    </Card>
  );
}