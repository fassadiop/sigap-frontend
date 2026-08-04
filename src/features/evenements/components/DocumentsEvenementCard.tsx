// src/features/evenements/components/DocumentsEvenementCard.tsx

"use client";

import {
  Download,
  Eye,
  FileText,
} from "lucide-react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";

import { Button } from "@/components/ui/Button";

export interface DocumentEvenement {
  id: number;

  type_document: string;

  nom_fichier: string;

  date_document?: string | null;
}

interface Props {
  documents: DocumentEvenement[];

  onView?(id: number): void;

  onDownload?(id: number): void;
}

export default function DocumentsEvenementCard({
  documents,
  onView,
  onDownload,
}: Props) {

  return (
    <Card>

      <CardHeader>

        <CardTitle className="flex items-center gap-2">

          <FileText className="h-5 w-5 text-primary" />

          Documents administratifs

        </CardTitle>

      </CardHeader>

      <CardContent>

        {documents.length === 0 ? (

          <div className="rounded-lg border border-dashed p-8 text-center text-muted-foreground">

            Aucun document associé à cet événement.

          </div>

        ) : (

          <div className="space-y-3">

            {documents.map((document) => (

              <div
                key={document.id}
                className="flex items-center justify-between rounded-lg border p-4"
              >

                <div>

                  <p className="font-medium">

                    {document.type_document}

                  </p>

                  <p className="text-sm text-muted-foreground">

                    {document.nom_fichier}

                  </p>

                  {document.date_document && (

                    <p className="text-xs text-muted-foreground">

                      {document.date_document}

                    </p>

                  )}

                </div>

                <div className="flex gap-2">

                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() =>
                      onView?.(document.id)
                    }
                  >
                    <Eye className="h-4 w-4"/>
                  </Button>

                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() =>
                      onDownload?.(document.id)
                    }
                  >
                    <Download className="h-4 w-4"/>
                  </Button>

                </div>

              </div>

            ))}

          </div>

        )}

      </CardContent>

    </Card>
  );
}