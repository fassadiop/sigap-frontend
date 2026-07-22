"use client";

import Link from "next/link";
import { useParams } from "next/navigation";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

import { useEvenement } from "../hooks/useEvenement";
import ValiderEvenementDialog from "../components/ValiderEvenementDialog";

import { cn } from "@/lib/utils";

export default function EvenementDetailPage() {
  const params = useParams();

  const id = Number(params.id);

  const { data, isLoading, isError } = useEvenement(id);

  if (isLoading) {
    return (
      <p className="text-sm text-muted-foreground">
        Chargement de l'événement...
      </p>
    );
  }

  if (isError) {
    return (
      <p className="text-sm text-destructive">
        Impossible de charger l'événement.
      </p>
    );
  }

  if (!data) {
    return (
      <p className="text-sm text-muted-foreground">
        Événement introuvable.
      </p>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">
            Validation de l'événement
          </h1>

          <p className="text-sm text-muted-foreground">
            Vérifiez les informations avant validation.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span
            className={cn(
              "inline-flex rounded-full px-3 py-1 text-sm font-medium",
              data.statut.code === "VALIDE" &&
                "bg-green-100 text-green-700",
              data.statut.code === "EN_ATTENTE" &&
                "bg-yellow-100 text-yellow-700",
              data.statut.code === "REJETEE" &&
                "bg-red-100 text-red-700"
            )}
          >
            {data.statut.libelle}
          </span>

          <Button
            nativeButton={false}
            variant="outline"
            render={<Link href="/rh/evenements" />}
          >
            Retour
          </Button>

          {data.statut.code === "EN_ATTENTE" && (
            <ValiderEvenementDialog
              evenementId={data.id}
            />
          )}
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Informations générales</CardTitle>
        </CardHeader>

        <CardContent className="grid gap-6 md:grid-cols-2">
          <div>
            <p className="text-sm text-muted-foreground">
              Agent
            </p>
            <p className="font-medium">
              {data.agent.prenom} {data.agent.nom}
            </p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground">
              Type d'événement
            </p>
            <p className="font-medium">
              {data.type_evenement.libelle}
            </p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground">
              Date d'effet
            </p>
            <p>{data.date_effet}</p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground">
              Date de fin
            </p>
            <p>{data.date_fin || "-"}</p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Acte administratif</CardTitle>
        </CardHeader>

        <CardContent className="space-y-4">
          <div>
            <p className="text-sm text-muted-foreground">
              Référence
            </p>
            <p>{data.reference_acte || "-"}</p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground">
              Objet
            </p>
            <p>{data.objet || "-"}</p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground">
              Description
            </p>
            <p className="whitespace-pre-line">
              {data.description || "-"}
            </p>
          </div>
        </CardContent>
      </Card>

    </div>
  );
}