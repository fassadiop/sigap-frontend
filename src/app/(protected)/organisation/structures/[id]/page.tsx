"use client";

import Link from "next/link";
import { useParams } from "next/navigation";

import {
  Building2,
  Phone,
  Globe,
  Mail,
  MapPin,
  Calendar,
  Pencil,
} from "lucide-react";

import { Card } from "@/components/ui/Card";

import { useStructure } from "@/hooks/useStructure";

export default function StructureDetailPage() {
  const params = useParams();

  const id = Number(params.id);

  const {
    data: structure,
    isLoading,
    isError,
  } = useStructure(id);

  if (isLoading) {
    return (
      <p className="text-sm text-muted-foreground">
        Chargement...
      </p>
    );
  }

  if (isError || !structure) {
    return (
      <p className="text-sm text-destructive">
        Structure introuvable.
      </p>
    );
  }

  return (
    <div className="space-y-6">

      <div className="flex items-center justify-between">

        <div>
          <h1 className="text-2xl font-bold">
            {structure.nom}
          </h1>

          <p className="mt-1 text-sm text-muted-foreground">
            {structure.code} • {structure.sigle}
          </p>
        </div>

        <Link
          href={`/organisation/structures/${structure.id}/modifier`}
          className="inline-flex h-10 items-center gap-2 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary/90"
        >
          <Pencil className="h-4 w-4" />
          Modifier
        </Link>

      </div>

      <Card className="p-6 space-y-6">

        <div className="flex items-center gap-3">
          <Building2 className="h-6 w-6 text-primary" />

          <div>
            <h2 className="font-semibold">
              Informations générales
            </h2>

            <p className="text-sm text-muted-foreground">
              Structure administrative
            </p>
          </div>
        </div>

        <dl className="grid grid-cols-1 gap-6 md:grid-cols-2">

          <div>
            <dt className="text-sm text-muted-foreground">
              Type
            </dt>

            <dd>
              {structure.type_structure.libelle}
            </dd>
          </div>

          <div>
            <dt className="text-sm text-muted-foreground">
              Structure parente
            </dt>

            <dd>
              {structure.parent?.nom ??
                "Aucune"}
            </dd>
          </div>

          <div>
            <dt className="text-sm text-muted-foreground">
              Code
            </dt>

            <dd>{structure.code}</dd>
          </div>

          <div>
            <dt className="text-sm text-muted-foreground">
              Sigle
            </dt>

            <dd>{structure.sigle}</dd>
          </div>

        </dl>

      </Card>

      <Card className="p-6 space-y-6">

        <div className="flex items-center gap-3">
          <Phone className="h-6 w-6 text-primary" />

          <div>
            <h2 className="font-semibold">
              Coordonnées
            </h2>
          </div>
        </div>

        <dl className="grid grid-cols-1 gap-6 md:grid-cols-2">

          <div className="flex items-center gap-2">
            <Phone className="h-4 w-4" />

            {structure.telephone || "-"}
          </div>

          <div className="flex items-center gap-2">
            <Mail className="h-4 w-4" />

            {structure.email || "-"}
          </div>

          <div className="flex items-center gap-2">
            <Globe className="h-4 w-4" />

            {structure.site_web || "-"}
          </div>

          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />

            {structure.date_creation ??
              "-"}
          </div>

          <div className="md:col-span-2 flex items-start gap-2">
            <MapPin className="mt-1 h-4 w-4" />

            {structure.adresse || "-"}
          </div>

        </dl>

      </Card>

    </div>
  );
}