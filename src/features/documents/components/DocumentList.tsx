"use client";

import {
  Download,
  Eye,
  FilePenLine,
  FileText,
  RefreshCcw,
  Trash2,
} from "lucide-react";

import { Button } from "@/components/ui/Button";

interface TypeDocument {
  libelle: string;
}

interface Agent {
  matricule: string;
  nom: string;
  prenom: string;
}

interface Evenement {
  id: number;
  agent: Agent;
}

export interface DocumentListItem {
  id: number;

  numero_document: string;

  date_document: string;

  signataire: string;

  description: string;

  extension: string;

  taille: number;

  type_document: TypeDocument;

  evenement: Evenement;
}

interface Props {
  documents: DocumentListItem[];

  loading?: boolean;

  onView(document: DocumentListItem): void;

  onEdit(document: DocumentListItem): void;

  onDownload(document: DocumentListItem): void;

  onReplace(document: DocumentListItem): void;

  onDelete(document: DocumentListItem): void;
}

function formatFileSize(size: number) {
  if (size < 1024) {
    return `${size} o`;
  }

  if (size < 1024 * 1024) {
    return `${(size / 1024).toFixed(1)} Ko`;
  }

  return `${(size / (1024 * 1024)).toFixed(1)} Mo`;
}

export default function DocumentList({
  documents,
  loading = false,
  onView,
  onEdit,
  onDownload,
  onReplace,
  onDelete,
}: Props) {

  if (loading) {
    return (
      <div className="rounded-xl border bg-card p-8 text-center">
        Chargement des documents...
      </div>
    );
  }

  if (documents.length === 0) {
    return (
      <div className="rounded-xl border bg-card p-8 text-center text-muted-foreground">
        Aucun document trouvé.
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border bg-card">

      <div className="divide-y">

        {documents.map((document) => (

          <div
            key={document.id}
            className="flex items-start justify-between gap-6 px-6 py-5 transition-colors hover:bg-muted/40"
          >

            <div className="flex min-w-0 gap-4">

              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-muted">
                <FileText className="h-5 w-5" />
              </div>

              <div className="min-w-0 space-y-2">

                <div className="flex flex-wrap items-center gap-2">

                  <h3 className="font-semibold">
                    {document.type_document.libelle}
                  </h3>

                  <span className="rounded-full bg-muted px-2 py-1 text-xs">
                    {document.extension.toUpperCase()}
                  </span>

                </div>

                <p className="text-sm text-muted-foreground">
                  {document.numero_document || "Sans numéro"}
                </p>

                <div className="grid gap-2 text-sm text-muted-foreground md:grid-cols-2">

                  <p>
                    <strong>Agent :</strong>{" "}
                    {document.evenement.agent.matricule}
                    {" - "}
                    {document.evenement.agent.prenom}{" "}
                    {document.evenement.agent.nom}
                  </p>

                  <p>
                    <strong>Date :</strong>{" "}
                    {document.date_document}
                  </p>

                  <p>
                    <strong>Signataire :</strong>{" "}
                    {document.signataire || "—"}
                  </p>

                  <p>
                    <strong>Taille :</strong>{" "}
                    {formatFileSize(document.taille)}
                  </p>

                </div>

                {document.description && (

                  <p className="text-sm text-muted-foreground">
                    {document.description}
                  </p>

                )}

              </div>

            </div>

            <div className="flex shrink-0 gap-1">

              <Button
                variant="ghost"
                size="icon"
                onClick={() => onView(document)}
              >
                <Eye className="h-4 w-4" />
              </Button>

              <Button
                variant="ghost"
                size="icon"
                onClick={() => onEdit(document)}
              >
                <FilePenLine className="h-4 w-4" />
              </Button>

              <Button
                variant="ghost"
                size="icon"
                onClick={() => onDownload(document)}
              >
                <Download className="h-4 w-4" />
              </Button>

              <Button
                variant="ghost"
                size="icon"
                onClick={() => onReplace(document)}
              >
                <RefreshCcw className="h-4 w-4" />
              </Button>

              <Button
                variant="ghost"
                size="icon"
                onClick={() => onDelete(document)}
              >
                <Trash2 className="h-4 w-4" />
              </Button>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}