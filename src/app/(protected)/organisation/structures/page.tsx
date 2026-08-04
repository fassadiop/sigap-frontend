"use client";

import Link from "next/link";
import { useState } from "react";
import { Building2, Search } from "lucide-react";

import Pagination from "@/components/ui/Pagination";
import { Input } from "@/components/ui";

import { useStructures } from "@/hooks/useStructure";

export default function StructuresPage() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const { data, isLoading, isError } =
    useStructures({
      search,
      page,
    });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">
            Structures
          </h1>

          <p className="mt-1 text-sm text-muted-foreground">
            Gestion des structures administratives
          </p>
        </div>

        <Link
          href="/organisation/structures/nouveau"
          className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          Nouvelle structure
        </Link>
      </div>

      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

        <Input
          value={search}
          placeholder="Rechercher une structure..."
          className="pl-10"
          onChange={(event) => {
            setSearch(event.target.value);
            setPage(1);
          }}
        />
      </div>

      {isLoading && (
        <p className="text-sm text-muted-foreground">
          Chargement des structures...
        </p>
      )}

      {isError && (
        <p className="text-sm text-destructive">
          Impossible de charger les structures.
        </p>
      )}

      {data && (
        <div className="overflow-hidden rounded-xl border bg-card">
          <div className="border-b px-6 py-4">
            <p className="text-sm text-muted-foreground">
              {data.count} structure
              {data.count > 1 ? "s" : ""}
            </p>
          </div>

          <div className="divide-y">
            {data.results.map((structure) => (
              <Link
                key={structure.id}
                href={`/organisation/structures/${structure.id}`}
                className="flex items-center justify-between gap-6 px-6 py-4 transition-colors hover:bg-muted/50"
              >
                <div className="flex min-w-0 items-center gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-muted">
                    <Building2 className="h-5 w-5" />
                  </div>

                  <div className="min-w-0">
                    <p className="font-medium">
                      {structure.nom}
                    </p>

                    <p className="text-sm text-muted-foreground">
                      {structure.code} • {structure.sigle}
                    </p>
                  </div>
                </div>

                <div className="hidden text-right md:block">
                  <p className="text-sm">
                    {
                      structure.type_structure
                        .libelle
                    }
                  </p>

                  <p className="mt-1 text-xs text-muted-foreground">
                    {structure.parent
                      ? structure.parent.nom
                      : "Aucune structure parente"}
                  </p>

                  {structure.telephone && (
                    <p className="mt-1 text-xs text-muted-foreground">
                      {structure.telephone}
                    </p>
                  )}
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