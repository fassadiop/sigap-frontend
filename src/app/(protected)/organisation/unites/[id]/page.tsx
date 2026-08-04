"use client";

import Link from "next/link";
import { useParams } from "next/navigation";

import {
  Building2,
  Pencil,
  Layers,
  User,
  Hash,
} from "lucide-react";

import { Card } from "@/components/ui/Card";

import { useUnite } from "@/hooks/useUnite";

export default function UniteDetailPage() {
  const params = useParams();

  const id = Number(params.id);

  const {
    data: unite,
    isLoading,
    isError,
  } = useUnite(id);

  if (isLoading) {
    return (
      <p className="text-sm text-muted-foreground">
        Chargement...
      </p>
    );
  }

  if (isError || !unite) {
    return (
      <p className="text-sm text-destructive">
        Impossible de charger cette unité.
      </p>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">
            {unite.nom}
          </h1>

          <p className="mt-1 text-sm text-muted-foreground">
            {unite.code}
            {unite.sigle && ` • ${unite.sigle}`}
          </p>
        </div>

        <Link
          href={`/organisation/unites/${unite.id}/modifier`}
          className="inline-flex h-10 items-center gap-2 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary/90"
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
              Position de l'unité dans l'organisation.
            </p>
          </div>
        </div>

        <dl className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div>
            <dt className="text-sm text-muted-foreground">
              Structure
            </dt>

            <dd>{unite.structure.nom}</dd>
          </div>

          <div>
            <dt className="text-sm text-muted-foreground">
              Type d'unité
            </dt>

            <dd>{unite.type_unite.libelle}</dd>
          </div>

          <div>
            <dt className="text-sm text-muted-foreground">
              Unité parente
            </dt>

            <dd>{unite.parent?.nom ?? "-"}</dd>
          </div>

          <div>
            <dt className="text-sm text-muted-foreground">
              Responsable
            </dt>

            <dd>{unite.responsable ?? "-"}</dd>
          </div>
        </dl>
      </Card>

      <Card className="space-y-6 p-6">
        <div className="flex items-center gap-3">
          <Layers className="h-6 w-6 text-primary" />

          <div>
            <h2 className="font-semibold">
              Identification
            </h2>
          </div>
        </div>

        <dl className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div>
            <dt className="text-sm text-muted-foreground">
              Code
            </dt>

            <dd>{unite.code}</dd>
          </div>

          <div>
            <dt className="text-sm text-muted-foreground">
              Sigle
            </dt>

            <dd>{unite.sigle || "-"}</dd>
          </div>

          <div className="md:col-span-2">
            <dt className="text-sm text-muted-foreground">
              Nom
            </dt>

            <dd>{unite.nom}</dd>
          </div>
        </dl>
      </Card>

      <Card className="space-y-6 p-6">
        <div className="flex items-center gap-3">
          <Hash className="h-6 w-6 text-primary" />

          <div>
            <h2 className="font-semibold">
              Paramètres
            </h2>
          </div>
        </div>

        <dl className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div>
            <dt className="text-sm text-muted-foreground">
              Ordre
            </dt>

            <dd>{unite.ordre}</dd>
          </div>

          <div>
            <dt className="text-sm text-muted-foreground">
              État
            </dt>

            <dd>
              {unite.actif ? "Active" : "Inactive"}
            </dd>
          </div>
        </dl>
      </Card>
    </div>
  );
}