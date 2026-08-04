"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import Pagination from "@/components/ui/Pagination";

import { useDeleteEvenement } from "../hooks/useDeleteEvenement";
import { useEvenements } from "../hooks/useEvenements";

import EvenementToolbar from "../components/EvenementToolbar";
import EvenementTable from "../components/EvenementTable";

export default function EvenementListPage() {
  const router = useRouter();

  const [search, setSearch] = useState("");

  const [page, setPage] = useState(1);

  const {
    data,
    isLoading,
    isError,
  } = useEvenements(
    page,
    search
  );

  const deleteMutation =
    useDeleteEvenement();

  return (
    <div className="space-y-6">

      <div>

        <h1 className="text-2xl font-bold">
          Événements de carrière
        </h1>

        <p className="mt-1 text-sm text-muted-foreground">
          Consultation et gestion des événements de carrière
        </p>

      </div>

      <EvenementToolbar
        search={search}
        onSearchChange={(value) => {
          setSearch(value);
          setPage(1);
        }}
        onAdd={() =>
          router.push(
            "/evenements/nouveau"
          )
        }
        onFilters={() => {
          console.log("Filtres");
        }}
      />

      {isLoading && (
        <p className="text-sm text-muted-foreground">
          Chargement des événements...
        </p>
      )}

      {isError && (
        <p className="text-sm text-destructive">
          Impossible de charger les événements.
        </p>
      )}

      {data && (
        <>
          <div className="rounded-xl border bg-card px-6 py-4">

            <p className="text-sm text-muted-foreground">

              {data.count}

              {" événement"}

              {data.count > 1
                ? "s"
                : ""}

            </p>

          </div>

          <EvenementTable
            evenements={data.results}
            loading={isLoading}
            onDelete={(id) =>
              deleteMutation.mutate(id)
            }
          />

          <Pagination
            page={page}
            total={data.count}
            pageSize={30}
            onPageChange={setPage}
          />

        </>
      )}

    </div>
  );
}