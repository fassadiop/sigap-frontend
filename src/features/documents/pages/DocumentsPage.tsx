"use client";

import { useState } from "react";

import Pagination from "@/components/ui/Pagination";

import { useDocuments } from "../hooks/useDocuments";

import DocumentToolbar from "../components/DocumentToolbar";
import DocumentList from "../components/DocumentList";

import DocumentAdministratifDialog from "../components/DocumentAdministratifDialog";

export default function DocumentsPage() {
  const [search, setSearch] = useState("");

  const [page, setPage] = useState(1);

  const [dialogOpen, setDialogOpen] = useState(false);

  const {
    data,
    isLoading,
    isError,
  } = useDocuments(
    search,
    page
  );

  return (
    <div className="space-y-6">

      <div>

        <h1 className="text-2xl font-bold">
          Documents administratifs
        </h1>

        <p className="mt-1 text-sm text-muted-foreground">
          Gestion documentaire des événements de carrière
        </p>

      </div>

      <DocumentToolbar
        search={search}
        onSearchChange={(value) => {
          setSearch(value);
          setPage(1);
        }}
        onAdd={() => {
          setDialogOpen(true);
        }}
        onFilters={() => {
          console.log("Filtres");
        }}
      />

      {isLoading && (
        <p className="text-sm text-muted-foreground">
          Chargement des documents...
        </p>
      )}

      {isError && (
        <p className="text-sm text-destructive">
          Impossible de charger les documents.
        </p>
      )}

      {data && (
        <>
          <div className="rounded-xl border bg-card px-6 py-4">

            <p className="text-sm text-muted-foreground">

              {data.count}

              {" document"}

              {data.count > 1 ? "s" : ""}

            </p>

          </div>

          <DocumentList
            documents={data.results}
            loading={isLoading}
            onView={(document) =>
              console.log("Voir", document)
            }
            onEdit={(document) =>
              console.log("Modifier", document)
            }
            onDownload={(document) =>
              console.log("Télécharger", document)
            }
            onReplace={(document) =>
              console.log("Remplacer", document)
            }
            onDelete={(document) =>
              console.log("Supprimer", document)
            }
          />

          <Pagination
            page={page}
            total={data.count}
            pageSize={10}
            onPageChange={setPage}
          />
        </>
      )}

      <DocumentAdministratifDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
      />

    </div>
  );
}