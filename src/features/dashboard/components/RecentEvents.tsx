"use client";

import Link from "next/link";

import { Plus } from "lucide-react";

import { DashboardEvenement } from "@/services/dashboard.service";
import { Card, Button } from "@/components/ui";
import { cn } from "@/lib/utils";

interface RecentEventsProps {
  evenements: DashboardEvenement[];
}

export default function RecentEvents({
  evenements,
}: RecentEventsProps) {

  console.log("RecentEvents", evenements);
  return (
    <Card className="p-6">
      <div className="mb-6 flex items-start justify-between">
        <div>
          <h2 className="text-lg font-semibold">
            Derniers événements
          </h2>

          <p className="text-sm text-muted-foreground">
            Activité récente de la carrière des agents
          </p>
        </div>

        <Link href="/evenements/nouveau">
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Nouvel événement
          </Button>
        </Link>
      </div>

      {evenements.length === 0 ? (
        <p className="text-sm text-muted-foreground">
          Aucun événement récent.
        </p>
      ) : (
        <div className="space-y-4">
          {evenements.map((evenement) => (
            <div
              key={evenement.id}
              className="flex items-center justify-between border-b pb-4 last:border-b-0 last:pb-0"
            >
              <div className="min-w-0">
                <p className="font-medium">
                  {evenement.agent}
                </p>

                <p className="text-sm text-muted-foreground">
                  {evenement.type_evenement}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-sm text-muted-foreground">
                  {evenement.date_effet}
                </span>

                <span
                  className={cn(
                    "rounded-full px-2 py-1 text-xs font-medium",
                    evenement.statut?.code === "EN_ATTENTE" &&
                      "bg-yellow-100 text-yellow-700",
                    evenement.statut?.code === "VALIDE" &&
                      "bg-green-100 text-green-700",
                    evenement.statut?.code === "REJETEE" &&
                      "bg-red-100 text-red-700"
                  )}
                >
                  {evenement.statut?.libelle ?? "-"}
                </span>

                <Button
                  nativeButton={false}
                  size="sm"
                  variant="outline"
                  render={<Link href={`/rh/evenements/${evenement.id}`} />}
                >
                  Consulter
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}