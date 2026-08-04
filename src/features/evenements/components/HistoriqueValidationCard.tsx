// src/features/evenements/components/HistoriqueValidationCard.tsx

"use client";

import {
  CheckCircle2,
  Clock3,
  XCircle,
} from "lucide-react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";

interface HistoriqueItem {
  id: number;

  etape: string;

  date: string;

  utilisateur?: string;

  statut: "VALIDE" | "EN_ATTENTE" | "REJETEE";
}

interface Props {
  historique: HistoriqueItem[];
}

export default function HistoriqueValidationCard({
  historique,
}: Props) {

  return (
    <Card>

      <CardHeader>

        <CardTitle>
          Historique de validation
        </CardTitle>

      </CardHeader>

      <CardContent>

        {historique.length === 0 ? (

          <div className="rounded-lg border border-dashed p-8 text-center text-muted-foreground">

            Aucun historique disponible.

          </div>

        ) : (

          <div className="space-y-6">

            {historique.map((item) => (

              <div
                key={item.id}
                className="flex items-start gap-4"
              >

                <div>

                  {item.statut === "VALIDE" && (
                    <CheckCircle2 className="h-6 w-6 text-green-600" />
                  )}

                  {item.statut === "EN_ATTENTE" && (
                    <Clock3 className="h-6 w-6 text-yellow-600" />
                  )}

                  {item.statut === "REJETEE" && (
                    <XCircle className="h-6 w-6 text-red-600" />
                  )}

                </div>

                <div className="flex-1">

                  <p className="font-medium">

                    {item.etape}

                  </p>

                  <p className="text-sm text-muted-foreground">

                    {item.date}

                  </p>

                  {item.utilisateur && (

                    <p className="text-xs text-muted-foreground">

                      Par {item.utilisateur}

                    </p>

                  )}

                </div>

              </div>

            ))}

          </div>

        )}

      </CardContent>

    </Card>
  );
}