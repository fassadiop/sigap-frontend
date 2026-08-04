"use client";

import Link from "next/link";
import { useParams } from "next/navigation";

import {
  Briefcase,
  Building2,
  Settings,
  Pencil,
} from "lucide-react";

import { Card } from "@/components/ui/Card";

import { usePoste } from "@/hooks/usePoste";

export default function PosteDetailPage() {
  const params = useParams();

  const id = Number(params.id);

  const {
    data: poste,
    isLoading,
    isError,
  } = usePoste(id);

  if (isLoading) {
    return (
      <p className="text-sm text-muted-foreground">
        Chargement du poste...
      </p>
    );
  }

  if (isError || !poste) {
    return (
      <p className="text-sm text-destructive">
        Impossible de charger ce poste.
      </p>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">
            {poste.libelle}
          </h1>

          <p className="mt-1 text-sm text-muted-foreground">
            {poste.code}
          </p>
        </div>

        <Link
          href={`/organisation/postes/${poste.id}/modifier`}
          className="inline-flex h-10 items-center gap-2 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          <Pencil className="h-4 w-4" />
          Modifier
        </Link>
      </div>

      <Card className="space-y-6 p-6">
        <div className="flex items-center gap-3">
          <Building2 className="h-6 w-6 text-primary" />

          <div>
            <h2 className="font-semibold">
              Organisation
            </h2>

            <p className="text-sm text-muted-foreground">
              Position du poste dans l'organisation.
            </p>
          </div>
        </div>

        <dl className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div>
            <dt className="text-sm text-muted-foreground">
              Structure
            </dt>

            <dd>{poste.structure.nom}</dd>
          </div>

          <div>
            <dt className="text-sm text-muted-foreground">
              Unité
            </dt>

            <dd>{poste.unite?.nom ?? "-"}</dd>
          </div>

          <div>
            <dt className="text-sm text-muted-foreground">
              Hiérarchie minimale
            </dt>

            <dd>
              {poste.hierarchie_minimale
                ? `${poste.hierarchie_minimale.code} - ${poste.hierarchie_minimale.libelle}`
                : "-"}
            </dd>
          </div>
        </dl>
      </Card>

      <Card className="space-y-6 p-6">
        <div className="flex items-center gap-3">
          <Briefcase className="h-6 w-6 text-primary" />

          <div>
            <h2 className="font-semibold">
              Identification
            </h2>

            <p className="text-sm text-muted-foreground">
              Informations générales du poste.
            </p>
          </div>
        </div>

        <dl className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div>
            <dt className="text-sm text-muted-foreground">
              Code
            </dt>

            <dd>{poste.code}</dd>
          </div>

          <div>
            <dt className="text-sm text-muted-foreground">
              Libellé
            </dt>

            <dd>{poste.libelle}</dd>
          </div>

          <div className="md:col-span-2">
            <dt className="text-sm text-muted-foreground">
              Description
            </dt>

            <dd>
              {poste.description || "-"}
            </dd>
          </div>
        </dl>
      </Card>

      <Card className="space-y-6 p-6">
        <div className="flex items-center gap-3">
          <Settings className="h-6 w-6 text-primary" />

          <div>
            <h2 className="font-semibold">
              Paramètres
            </h2>

            <p className="text-sm text-muted-foreground">
              Paramètres du poste.
            </p>
          </div>
        </div>

        <dl className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div>
            <dt className="text-sm text-muted-foreground">
              Poste de responsabilité
            </dt>

            <dd>
              {poste.est_responsable
                ? "Oui"
                : "Non"}
            </dd>
          </div>

          <div>
            <dt className="text-sm text-muted-foreground">
              Poste budgétisé
            </dt>

            <dd>
              {poste.est_budgetise
                ? "Oui"
                : "Non"}
            </dd>
          </div>

          <div>
            <dt className="text-sm text-muted-foreground">
              Statut
            </dt>

            <dd>
              {poste.actif
                ? "Actif"
                : "Inactif"}
            </dd>
          </div>
        </dl>
      </Card>
    </div>
  );
}