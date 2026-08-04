"use client";

/*
==========================================================
SGCP - Système de Gestion de Carrière du Personnel

Fichier :
    src/app/(dashboard)/administration/utilisateurs/page.tsx

Description :
    Consultation et gestion des comptes
    utilisateurs du SGCP.

Auteur : SGCP
Version : 1.0
==========================================================
*/

import Link from "next/link";
import { useState } from "react";
import {
  Search,
  UserCog,
} from "lucide-react";

import Pagination from "@/components/ui/Pagination";
import { Input } from "@/components/ui";

import { useUtilisateurs } from "@/hooks/administration/useUtilisateurs";

export default function UtilisateursPage() {
  const [search, setSearch] = useState("");

  const [page, setPage] = useState(1);

  const {
    data,
    isLoading,
    isError,
  } = useUtilisateurs({
    search,
    page,
  });

  return (
    <div className="space-y-6">

      <div className="flex items-center justify-between gap-4">

        <div>

          <h1 className="text-2xl font-bold">
            Utilisateurs
          </h1>

          <p className="mt-1 text-sm text-muted-foreground">
            Gestion des comptes utilisateurs du SGCP
          </p>

        </div>

        <Link
          href="/administration/utilisateurs/nouveau"
          className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          Créer un compte
        </Link>

      </div>

      <div className="relative max-w-md">

        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

        <Input
          value={search}
          onChange={(event) => {
            setSearch(event.target.value);
            setPage(1);
          }}
          placeholder="Rechercher un utilisateur..."
          className="pl-10"
        />

      </div>

      {isLoading && (
        <p className="text-sm text-muted-foreground">
          Chargement des utilisateurs...
        </p>
      )}

      {isError && (
        <p className="text-sm text-destructive">
          Impossible de charger les utilisateurs.
        </p>
      )}

      {data && (
        <div className="overflow-hidden rounded-xl border bg-card">

          <div className="border-b px-6 py-4">

            <p className="text-sm text-muted-foreground">
              {data.count} utilisateur
              {data.count > 1 ? "s" : ""}
            </p>

          </div>

          <div className="divide-y">

            {data.results.map((utilisateur) => (

              <Link
                key={utilisateur.id}
                href={`/administration/utilisateurs/${utilisateur.id}`}
                className="flex items-center justify-between gap-6 px-6 py-4 transition-colors hover:bg-muted/50"
              >

                <div className="flex min-w-0 items-center gap-4">

                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-muted">

                    <UserCog className="h-5 w-5" />

                  </div>

                  <div className="min-w-0">

                    <p className="font-medium">
                      {utilisateur.first_name}{" "}
                      {utilisateur.last_name}
                    </p>

                    <p className="text-sm text-muted-foreground">
                      {utilisateur.username}
                    </p>

                  </div>

                </div>

                <div className="hidden text-right md:block">

                  <p className="text-sm">
                    {utilisateur.email ||
                      "Email non renseigné"}
                  </p>

                  <p className="mt-1 text-xs text-muted-foreground">
                    {utilisateur.groupes.join(", ")}
                  </p>

                </div>

              </Link>

            ))}

          </div>

          <Pagination
            page={page}
            total={data.count}
            pageSize={30}
            onPageChange={setPage}
          />

        </div>
      )}

    </div>
  );
}