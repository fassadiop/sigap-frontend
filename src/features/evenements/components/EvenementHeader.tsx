// src/features/evenements/components/EvenementHeader.tsx

"use client";

import Link from "next/link";

import {
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  Clock3,
  FilePenLine,
  UserRound,
} from "lucide-react";

import { Button } from "@/components/ui/Button";

import { cn } from "@/lib/utils";

interface Props {
  typeEvenement: string;

  dateEffet: string;

  agent: {
    matricule: string;
    nom: string;
    prenom: string;
  };

  statut: {
    code: string;
    libelle: string;
  };

  actions?: React.ReactNode;
}

export default function EvenementHeader({
  typeEvenement,
  dateEffet,
  agent,
  statut,
  actions,
}: Props) {
  return (
    <div className="rounded-xl border bg-card p-6">

      <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">

        <div className="flex items-start gap-4">

          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">

            <UserRound className="h-8 w-8 text-primary" />

          </div>

          <div>

            <h1 className="text-3xl font-bold">

              {typeEvenement}

            </h1>

            <p className="mt-2 text-lg font-medium">

              {agent.prenom} {agent.nom}

            </p>

            <div className="mt-3 flex flex-wrap items-center gap-5 text-sm text-muted-foreground">

              <div className="flex items-center gap-2">

                <UserRound className="h-4 w-4" />

                {agent.matricule}

              </div>

              <div className="flex items-center gap-2">

                <CalendarDays className="h-4 w-4" />

                Effet : {dateEffet}

              </div>

            </div>

          </div>

        </div>

        <div className="flex flex-col items-end gap-4">

          <span
            className={cn(
              "inline-flex items-center rounded-full px-4 py-2 text-sm font-semibold",

              statut.code === "VALIDE" &&
                "bg-green-100 text-green-700",

              statut.code === "EN_ATTENTE" &&
                "bg-yellow-100 text-yellow-700",

              statut.code === "REJETEE" &&
                "bg-red-100 text-red-700"
            )}
          >
            {statut.code === "VALIDE" && (
              <CheckCircle2 className="mr-2 h-4 w-4" />
            )}

            {statut.code === "EN_ATTENTE" && (
              <Clock3 className="mr-2 h-4 w-4" />
            )}

            {statut.libelle}

          </span>

          <div className="flex flex-wrap justify-end gap-2">

            <div className="flex flex-wrap justify-end gap-2">
                {actions}
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}