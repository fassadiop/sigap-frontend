// src/features/evenements/components/EvenementTable.tsx

"use client";

import Link from "next/link";

import {
  Eye,
  FilePenLine,
  Trash2,
  UserRound,
} from "lucide-react";

import { Button } from "@/components/ui/Button";

export interface EvenementTableItem {
  id: number;

  date_effet: string;

  reference_acte?: string;

  agent: {
    matricule: string;
    nom: string;
    prenom: string;
  };

  type_evenement: {
    libelle: string;
  };

  statut?: {
    libelle: string;
  };
}

interface Props {
  evenements: EvenementTableItem[];

  loading?: boolean;

  onDelete(id: number): void;
}

export default function EvenementTable({
  evenements,
  loading = false,
  onDelete,
}: Props) {
  if (loading) {
    return (
      <div className="rounded-lg border p-8 text-center">
        Chargement des événements...
      </div>
    );
  }

  if (evenements.length === 0) {
    return (
      <div className="rounded-lg border p-8 text-center text-muted-foreground">
        Aucun événement trouvé.
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border bg-card">

      <table className="w-full">

        <thead className="bg-muted">

          <tr>

            <th className="px-4 py-3 text-left">
              Agent
            </th>

            <th className="px-4 py-3 text-left">
              Événement
            </th>

            <th className="px-4 py-3 text-left">
              Référence
            </th>

            <th className="px-4 py-3 text-left">
              Date d'effet
            </th>

            <th className="px-4 py-3 text-left">
              Statut
            </th>

            <th className="px-4 py-3 text-right">
              Actions
            </th>

          </tr>

        </thead>

        <tbody>

          {evenements.map((item) => (

            <tr
              key={item.id}
              className="border-t"
            >

              <td className="px-4 py-3">

                <div className="flex items-center gap-3">

                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted">

                    <UserRound className="h-5 w-5"/>

                  </div>

                  <div>

                    <p className="font-medium">

                      {item.agent.prenom}{" "}

                      {item.agent.nom}

                    </p>

                    <p className="text-sm text-muted-foreground">

                      {item.agent.matricule}

                    </p>

                  </div>

                </div>

              </td>

              <td className="px-4 py-3">

                {item.type_evenement.libelle}

              </td>

              <td className="px-4 py-3">

                {item.reference_acte || "-"}

              </td>

              <td className="px-4 py-3">

                {item.date_effet}

              </td>

              <td className="px-4 py-3">

                {item.statut?.libelle ?? "-"}

              </td>

              <td className="px-4 py-3">

                <div className="flex justify-end gap-2">

                  <Button
                    size="icon"
                    variant="ghost"
                    nativeButton={false}
                    render={
                      <Link
                        href={`/rh/evenements/${item.id}`}
                      />
                    }
                  >
                    <Eye className="h-4 w-4"/>
                  </Button>

                  <Button
                    size="icon"
                    variant="ghost"
                    nativeButton={false}
                    render={
                      <Link
                        href={`/rh/evenements/${item.id}/modifier`}
                      />
                    }
                  >
                    <FilePenLine className="h-4 w-4"/>
                  </Button>

                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() =>
                      onDelete(item.id)
                    }
                  >
                    <Trash2 className="h-4 w-4"/>
                  </Button>

                </div>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}