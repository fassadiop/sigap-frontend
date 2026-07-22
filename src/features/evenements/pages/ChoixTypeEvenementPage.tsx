"use client";

import Link from "next/link";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";

import { Button } from "@/components/ui/Button";

const EVENEMENTS = [
  {
    label: "Recrutement",
    href: "/rh/evenements/recrutement/nouveau",
  },
  {
    label: "Titularisation",
    href: "/rh/evenements/titularisation/nouveau",
  },
  {
    label: "Affectation",
    href: "/rh/evenements/affectation/nouveau",
  },
  {
    label: "Mutation",
    href: "/rh/evenements/mutation/nouveau",
  },
  {
    label: "Nomination",
    href: "/rh/evenements/nomination/nouveau",
  },
  {
    label: "Reclassement",
    href: "/rh/evenements/reclassement/nouveau",
  },
  {
    label: "Intérim",
    href: "/rh/evenements/interim/nouveau",
  },
  {
    label: "Fin d'intérim",
    href: "/rh/evenements/fin-interim/nouveau",
  },
  {
    label: "Disponibilité",
    href: "/rh/evenements/disponibilite/nouveau",
  },
  {
    label: "Détachement",
    href: "/rh/evenements/detachement/nouveau",
  },
  {
    label: "Mise à disposition",
    href: "/rh/evenements/mise-disposition/nouveau",
  },
  {
    label: "Réintégration",
    href: "/rh/evenements/reintegration/nouveau",
  },
  {
    label: "Démission",
    href: "/rh/evenements/demission/nouveau",
  },
  {
    label: "Retraite",
    href: "/rh/evenements/retraite/nouveau",
  },
  {
    label: "Radiation",
    href: "/rh/evenements/radiation/nouveau",
  },
];

export default function ChoixTypeEvenementPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          Choisir un type d'événement
        </CardTitle>
      </CardHeader>

      <CardContent>
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {EVENEMENTS.map((evenement) => (
            <Button
              key={evenement.href}
              render={<Link href={evenement.href} />}
            >
              {evenement.label}
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}