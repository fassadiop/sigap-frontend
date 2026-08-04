"use client";

import {
  AlertTriangle,
  CheckCircle2,
  Download,
  Eye,
  FileText,
} from "lucide-react";

import { Button } from "@/components/ui/Button";

import type {
  DocumentAdministratifAgent,
  DocumentPersonnelAgent,
} from "@/services/agent.service";

type DocumentType =
  | DocumentAdministratifAgent
  | DocumentPersonnelAgent;

interface DocumentCardProps {
  doc: DocumentType;

  showEvenement?: boolean;

  showStructure?: boolean;

  showVerification?: boolean;

  showExpiration?: boolean;

  showActions?: boolean;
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

export default function DocumentCard({
  doc,
  showEvenement = false,
  showStructure = false,
  showVerification = false,
  showExpiration = false,
  showActions = true,
}: DocumentCardProps) {
  const isPersonnel = "est_verifie" in doc;

  const visualiser = () => {
    if (!doc.fichier) return;

    window.open(doc.fichier, "_blank");
  };

  const telecharger = () => {
    if (!doc.fichier) return;

    const lien = window.document.createElement("a");

    lien.href = doc.fichier;
    lien.download = doc.numero_document ?? "";

    window.document.body.appendChild(lien);
    lien.click();
    window.document.body.removeChild(lien);
  };

  return (
    <div className="flex flex-col justify-between gap-4 rounded-lg border p-5 md:flex-row md:items-start">
      <div className="flex min-w-0 gap-4">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-muted">
          <FileText className="h-5 w-5" />
        </div>

        <div className="min-w-0">

          <div className="flex flex-wrap items-center gap-2">

            <h4 className="font-semibold">
              {doc.type_document.libelle}
            </h4>

            {showVerification &&
              isPersonnel &&
              doc.est_verifie && (
                <span className="inline-flex items-center gap-1 rounded-full bg-muted px-2.5 py-1 text-xs font-medium">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Vérifié
                </span>
              )}

            {showVerification &&
              isPersonnel &&
              !doc.est_verifie && (
                <span className="rounded-full bg-muted px-2.5 py-1 text-xs font-medium">
                  À vérifier
                </span>
              )}

            {showExpiration &&
              isPersonnel &&
              doc.est_expire && (
                <span className="rounded-full border px-2.5 py-1 text-xs font-medium">
                  Expiré
                </span>
              )}

            {showExpiration &&
              isPersonnel &&
              doc.expire_bientot && (
                <span className="inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-medium">
                  <AlertTriangle className="h-3.5 w-3.5" />
                  Expire bientôt
                </span>
              )}
          </div>

          {doc.numero_document && (
            <p className="mt-2 text-sm">
              N° {doc.numero_document}
            </p>
          )}

          <div className="mt-2 space-y-1 text-xs text-muted-foreground">

            {doc.date_document && (
              <p>
                Date : {doc.date_document}
              </p>
            )}

            {showExpiration &&
              isPersonnel &&
              doc.date_expiration && (
                <p>
                  Expiration : {doc.date_expiration}
                </p>
              )}

            {showStructure &&
              "structure_emettrice" in doc &&
              doc.structure_emettrice && (
                <p>
                  Structure : {doc.structure_emettrice.nom}
                </p>
              )}

            {"signataire" in doc &&
              doc.signataire && (
                <p>
                  Signataire : {doc.signataire}
                </p>
              )}

            {showEvenement &&
              "evenement" in doc &&
              doc.evenement && (
                <p>
                  Événement : #{doc.evenement.id}
                  {" • "}
                  {doc.evenement.date_effet}
                </p>
              )}

            <p>
              {doc.extension.toUpperCase()}
              {" • "}
              {formatFileSize(doc.taille)}
            </p>

          </div>

          {doc.description && (
            <p className="mt-3 text-sm text-muted-foreground">
              {doc.description}
            </p>
          )}

        </div>
      </div>

      {showActions &&
        doc.fichier && (
          <div className="flex shrink-0 gap-2">

            <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={visualiser}
            >
                <Eye className="mr-2 h-4 w-4" />
                Visualiser
            </Button>

            <Button
                type="button"
                size="sm"
                onClick={telecharger}
            >
                <Download className="mr-2 h-4 w-4" />
                Télécharger
            </Button>

          </div>
        )}
    </div>
  );
}